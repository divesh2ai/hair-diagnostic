import { priceSelection } from "@/lib/commerce/partialCheckout";
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";

import {
  evaluateOrderForPatientCharge,
  evaluateKitForPatientSale,
} from "@/lib/commerce/sellability";
import { getKitInfo } from "@hairos/packages/registries/kits/info";
import {
  isSubstitutionUsable,
  type KitSubstitution,
} from "@/lib/commerce/substitution";

const CART_ROUTE = path.join(
  process.cwd(),
  "apps/patient-portal/src/app/api/cart/[assessmentId]/route.ts",
);
const CHECKOUT_ROUTE = path.join(
  process.cwd(),
  "apps/patient-portal/src/app/api/cart/[assessmentId]/checkout/route.ts",
);
// The Clinic Order refactor moved the shared order query (commercial charge
// evaluation, doctor resolution, subtotal gating) into lib/cart/loadCartData —
// the ONE module both the API route and the page's server render call — and
// split the page into a doctor's ClinicOrderView and a patient's read-only
// PatientPlanView. These invariants assert against where each behaviour now
// lives, so they still pin the real fail-closed guarantees rather than the
// old single ecommerce page.
const CART_LOADER = path.join(
  process.cwd(),
  "apps/patient-portal/src/lib/cart/loadCartData.ts",
);
const CART_PATIENT_VIEW = path.join(
  process.cwd(),
  "apps/patient-portal/src/app/cart/[assessmentId]/PatientPlanView.tsx",
);
const CART_CLINIC_VIEW = path.join(
  process.cwd(),
  "apps/patient-portal/src/app/cart/[assessmentId]/ClinicOrderView.tsx",
);

const read = (p: string) => readFileSync(p, "utf8");

// The nine distinct identifiers actually present in KitOrderIntent.kitIds.
const LIVE_IDENTIFIERS = [
  "FPHL",
  "PRO IMMUNE GOLD",
  "MPHL",
  "IRON UP GOLD",
  "PHENOTYPE INFLAMATION",
  "PRO FACT META B PCOS",
  "HAIR FACT TE GOLD",
  "PRO FACT META B",
  "META_B",
];

describe("the fabricated price is gone from the patient path", () => {
  it("the cart route neither imports nor calls the fabricating helpers", () => {
    // Strip comments first: the files deliberately explain why these helpers
    // were removed, and naming them in prose is not using them. The route and
    // the shared loader are BOTH checked — the fabricating helpers must be
    // absent from the whole patient path — and the governed charge evaluation
    // now runs in the loader both the route and the page call.
    const stripComments = (s: string) =>
      s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
    const routeCode = stripComments(read(CART_ROUTE));
    const loaderCode = stripComments(read(CART_LOADER));

    for (const code of [routeCode, loaderCode]) {
      expect(code).not.toMatch(/import[^;]*\bpriceForKit\b[^;]*;/);
      expect(code).not.toMatch(/import[^;]*\btotalRevenueInr\b[^;]*;/);
      expect(code).not.toMatch(/\bpriceForKit\s*\(/);
      expect(code).not.toMatch(/\btotalRevenueInr\s*\(/);
    }
    expect(loaderCode).toMatch(/evaluateOrderForPatientCharge\s*\(/);
  });

  // The 2026-09-08 budget-substitution reconciliation (see
  // docs/kit-price-reconciliation-2026-09-08.md) did two things that between
  // them change the outcome for most of these nine LIVE identifiers:
  //   1. Approved prices for 11 canonical kits.
  //   2. Added 8 new commercial-identity aliases to
  //      lib/commerce/kitIdentity.ts's APPROVED_KIT_ALIASES — a prerequisite
  //      the budget-substitution feature needed, because
  //      src/packages/ai-engine/kit-scorer (the engine every current AND
  //      historical consultation's kitId actually comes from) emits the long
  //      clinical spelling ("HAIR FACT TE GOLD", "PRO IMMUNE GOLD", "IRON UP
  //      GOLD", …) for every compound kit name, not the short canonical key
  //      — commercial identity is still EXACT-MATCH ONLY, it just now has
  //      more entries in its exact-match table.
  // None of the nine stays blocked any more. "PRO FACT META B" / "META_B" were
  // approved for direct patient sale on 2026-09-19, and "PRO FACT META B PCOS"
  // — the last hold — was confirmed on 2026-09-28 to name the single PCOS 6
  // (veg) product (canonical PCOS, ₹3,009) and promoted from a review hold to
  // an approved alias. So every live identifier is now genuinely chargeable,
  // exactly like the 2026-09-08 reconciled ones. A still-blocked example (for
  // the fail-closed assertions that need one) is any clinical spelling that was
  // never aliased, e.g. "HAIR FACT POST MENOPAUSE VEG".
  const STILL_BLOCKED_LIVE_IDENTIFIERS: string[] = [];
  const NOW_CHARGEABLE_LIVE_IDENTIFIERS = [
    "FPHL",
    "MPHL",
    "PHENOTYPE INFLAMATION",
    "PRO IMMUNE GOLD",
    "IRON UP GOLD",
    "HAIR FACT TE GOLD",
    "PRO FACT META B",
    "META_B",
    "PRO FACT META B PCOS",
  ];

  it("no live identifier can produce a patient price at all today, unless reconciled", () => {
    for (const raw of STILL_BLOCKED_LIVE_IDENTIFIERS) {
      const d = evaluateKitForPatientSale(raw);
      expect(d.sellable).toBe(false);
      expect(d.chargeableAmountMinor).toBeNull();
    }
  });

  it("the three reconciled live identifiers are now genuinely chargeable", () => {
    for (const raw of NOW_CHARGEABLE_LIVE_IDENTIFIERS) {
      const d = evaluateKitForPatientSale(raw);
      expect(d.sellable).toBe(true);
      expect(d.chargeableAmountMinor).toBeGreaterThan(0);
    }
  });

  it("nothing anywhere can yield the 5500 default", () => {
    // 5500 rupees is 550000 paise. Neither figure may appear as a chargeable
    // amount for any identifier, real, reconciled, or invented.
    for (const raw of [
      ...LIVE_IDENTIFIERS,
      "TOTALLY UNKNOWN KIT",
      "",
      "   ",
    ]) {
      const d = evaluateKitForPatientSale(raw);
      expect(d.chargeableAmountMinor).not.toBe(550000);
      expect(d.chargeableAmountMinor).not.toBe(5500);
    }
    for (const raw of STILL_BLOCKED_LIVE_IDENTIFIERS) {
      expect(evaluateKitForPatientSale(raw).chargeableAmountMinor).toBeNull();
    }
  });

  it("the cart page derives no price arithmetic from a raw unit price", () => {
    // The patient's read-only plan is where a total would be shown; it must
    // read the server-computed subtotal, never multiply a raw unit price (the
    // old page multiplied a never-null unitPriceInr — that field is gone).
    const src = read(CART_PATIENT_VIEW);
    expect(src).not.toMatch(/unitPriceInr/);
    expect(src).toMatch(/subtotalMinor/);
  });
});

describe("PRO FACT META B PCOS resolves to PCOS (veg) by approved alias", () => {
  it("the clinical registry names it the veg PCOS 6 product", () => {
    // The commercial alias below points at this same canonical (PCOS), so the
    // patient sees this display name — but resolution is the exact-match table,
    // not this normaliser (see the fuzzy-refusal test).
    expect(getKitInfo("PRO FACT META B PCOS")?.displayName).toBe(
      "PRO FACT META B - PCOS 6 (veg)",
    );
  });

  it("the commercial decision now resolves it to PCOS and sells at ₹3,009", () => {
    // Doctor-confirmed 2026-09-28: promoted from a review hold to an approved
    // alias, with canonical PCOS repriced ₹2,291 → ₹3,009 and cleared for sale.
    const d = evaluateKitForPatientSale("PRO FACT META B PCOS");
    expect(d.identityStatus).toBe("RESOLVED");
    expect(d.canonicalKitId).toBe("PCOS");
    expect(d.priceStatus).toBe("PRICE_APPROVED");
    expect(d.sellable).toBe(true);
    expect(d.chargeableAmountMinor).toBe(300900);
    expect(d.reasons).toEqual([]);
  });

  it("the raw identifier survives verbatim, and the loader names it via the canonical", () => {
    const d = evaluateKitForPatientSale("PRO FACT META B PCOS");
    // The canonical form never overwrites the source snapshot, even when resolved.
    expect(d.sourceIdentifierSnapshot).toBe("PRO FACT META B PCOS");
    // The loader (the one query the route and the page share) names a kit via
    // its resolved canonical id — now non-null for this identifier.
    expect(read(CART_LOADER)).toMatch(
      /decision\.canonicalKitId \? getKitInfo\(decision\.canonicalKitId\)/,
    );
  });

  it("no unknown identifier fuzzy-resolves commercially", () => {
    for (const unknown of [
      "PCOS 6",
      "PRO FACT META B PCOS 6 (veg)",
      "META-B PCOS",
      "TE GOLD VEG",
      "HEALTHY 9",
      "some kit that does not exist",
    ]) {
      const d = evaluateKitForPatientSale(unknown);
      expect(d.identityStatus).toBe("UNRESOLVED");
      expect(d.canonicalKitId).toBeNull();
    }
  });

  it("the approved alias still resolves — this is not a blanket refusal", () => {
    const d = evaluateKitForPatientSale("PHENOTYPE INFLAMATION");
    expect(d.identityStatus).toBe("RESOLVED");
    expect(d.canonicalKitId).toBe("PHENOTYPE_INFLAMMATION");
    // Reconciled 2026-09-08 as part of the budget-substitution feature (see
    // docs/kit-price-reconciliation-2026-09-08.md) — resolution AND price are
    // both now approved, so this identifier is genuinely chargeable.
    expect(d.priceStatus).toBe("PRICE_APPROVED");
    expect(d.sellable).toBe(true);
    expect(d.chargeableAmountMinor).toBe(349500);
    expect(d.sourceIdentifierSnapshot).toBe("PHENOTYPE INFLAMATION");
  });

  it("an identity that resolves but has no approved price is still blocked", () => {
    // POST_MENOPAUSE: a real canonical kit, exact-match resolvable, whose MRP is
    // deliberately kept distinct from an approved charge — so it resolves but
    // carries no APPROVED price. (ALOPECIA_AREATA was the prior example until it
    // was approved for patient sale on 2026-10-15.)
    const d = evaluateKitForPatientSale("POST_MENOPAUSE");
    expect(d.identityStatus).toBe("RESOLVED");
    expect(d.priceStatus).toBe("PRICE_PRESENT");
    expect(d.sellable).toBe(false);
    expect(d.reasons).toContain("PRICE_NOT_APPROVED");
  });
});

describe("no misleading total, no monetary progression", () => {
  it("a cart with one unresolved line has no total", () => {
    const order = evaluateOrderForPatientCharge([
      "FPHL",
      "HAIR FACT POST MENOPAUSE VEG", // no approved alias — genuinely unresolved
    ]);
    expect(order.chargeable).toBe(false);
    expect(order.totalAmountMinor).toBeNull();
  });

  it("a cart of resolved-but-unapproved lines still has no total", () => {
    // POST_MENOPAUSE + POST_MENOPAUSE_VEG: both resolve, neither has an approved
    // price (their MRP is kept distinct from an approved charge). ALOPECIA_AREATA
    // / HEALTHY_9 are deliberately NOT used here any more — approved for patient
    // sale on 2026-10-15.
    // POST_MENOPAUSE_VEG was approved 2026-11-26; POST_MENOPAUSE is still MRP-only.
    const order = evaluateOrderForPatientCharge(["POST_MENOPAUSE"]);
    expect(order.chargeable).toBe(false);
    expect(order.totalAmountMinor).toBeNull();
    expect(order.blockingReasons).toContain("PRICE_NOT_APPROVED");
  });

  it("a cart of fully-reconciled lines now totals correctly", () => {
    // FPHL + MPHL: both reconciled 2026-09-08 — see the note on
    // NOW_CHARGEABLE_LIVE_IDENTIFIERS above for why these specific raw ids
    // (not the others) resolve.
    const order = evaluateOrderForPatientCharge(["FPHL", "MPHL"]);
    expect(order.chargeable).toBe(true);
    expect(order.totalAmountMinor).toBe(360100 + 365500);
  });

  it("real prescriptions that resolved-but-were-blocked (on identity or price) are now chargeable", () => {
    // Both exceptions among "still non-chargeable" below — kept separate
    // because their outcome genuinely changed with the reconciliation.
    // "FPHL" was blocked on price alone; "MPHL" + "PRO IMMUNE GOLD" needed
    // both the new alias AND the new price to become chargeable.
    const fphlOnly = evaluateOrderForPatientCharge(["FPHL"]);
    expect(fphlOnly.chargeable).toBe(true);
    expect(fphlOnly.totalAmountMinor).toBe(360100);

    // PRO_IMMUNE_GOLD is ₹2,636 on the 2026-10-14 approved sheet.
    const mphlProImmune = evaluateOrderForPatientCharge(["MPHL", "PRO IMMUNE GOLD"]);
    expect(mphlProImmune.chargeable).toBe(true);
    expect(mphlProImmune.totalAmountMinor).toBe(365500 + 263800);
  });

  it("every other real prescription on file remains non-chargeable", () => {
    // Each of these still contains at least one line blocked on identity (a
    // spelling with no canonical match or approved alias, or an identifier
    // explicitly held for review) or on price (a resolved kit that carries no
    // APPROVED price). META_B is deliberately NOT used to make an order blocked
    // any more — it is now approved for patient sale, as are "PRO FACT META B
    // PCOS" and HBR (2026-09-28) — so these orders lean on identifiers that
    // genuinely still cannot charge: "HAIR FACT POST MENOPAUSE VEG" (a clinical
    // spelling with no approved alias, unresolved) and ALOPECIA_AREATA /
    // HEALTHY_9 (resolve, but were never price-approved).
    // ALOPECIA_AREATA / HEALTHY_9 were approved for patient sale 2026-10-15, so
    // these now lean on POST_MENOPAUSE / POST_MENOPAUSE_VEG (resolve, MRP-only).
    const realOrders = [
      ["HAIR FACT POST MENOPAUSE VEG", "IRON UP GOLD"],
      ["HAIR FACT TE GOLD", "POST_MENOPAUSE"],
      ["POST_MENOPAUSE", "IRON UP GOLD"], // POST_MENOPAUSE_VEG approved 2026-11-26
    ];
    for (const kits of realOrders) {
      const order = evaluateOrderForPatientCharge(kits);
      expect(order.chargeable).toBe(false);
      expect(order.totalAmountMinor).toBeNull();
    }
  });

  it("the checkout delegates to server-priced selected transactions", () => {
    expect(read(CHECKOUT_ROUTE)).toContain("recordCartPurchase");
    const selectionSource=read("apps/patient-portal/src/lib/commerce/partialCheckout.ts");
    expect(selectionSource).toContain("evaluateOrderForPatientCharge");
    expect(selectionSource).toContain("if (!pricing.chargeable)");
  });

  it("partial purchase blocks an unpriced selection but does not bill an unselected kit", () => {
    // A blocked recommendation must not poison an unrelated approved purchase.
    expect(()=>priceSelection(["TE_GOLD","POST_MENOPAUSE"],[{kitId:"POST_MENOPAUSE",boxes:1}])).toThrow("ORDER_NOT_CHARGEABLE");
    expect(priceSelection(["TE_GOLD","POST_MENOPAUSE"],[{kitId:"TE_GOLD",boxes:1}]).amountMinor).toBe(311600);
  });

  it("the loader emits a subtotal only when the whole order is chargeable", () => {
    // Subtotal gating moved into loadCartData, the one query the route and the
    // page share, so both callers get null rather than a partial total.
    const src = read(CART_LOADER);
    expect(src).toMatch(/commercial\.chargeable\s*\n?\s*\?/);
    expect(src).toMatch(/subtotalMinor/);
  });
});

describe("substitution contract (types only, not yet implemented)", () => {
  const base: KitSubstitution = {
    prescribedSourceIdentifierSnapshot: "PRO FACT META B",
    prescribedCanonicalKitId: "META_B",
    prescribedIdentityStatus: "RESOLVED",
    alternativeCanonicalKitId: "HEALTHY_9",
    reason: "LOWER_COST_ALTERNATIVE",
    reasonNote: null,
    requiresDoctorApproval: true,
    approvalStatus: "PENDING_DOCTOR_APPROVAL",
    approvedByDoctorId: null,
    approvedAt: null,
    finalSuppliedCanonicalKitId: null,
  };

  it("blocks a substitution awaiting doctor approval", () => {
    expect(isSubstitutionUsable(base)).toBe(false);
  });

  it("allows one that has been approved", () => {
    expect(isSubstitutionUsable({ ...base, approvalStatus: "APPROVED" })).toBe(
      true,
    );
  });

  it("blocks a rejected substitution even when approval was not required", () => {
    expect(
      isSubstitutionUsable({
        ...base,
        requiresDoctorApproval: false,
        approvalStatus: "REJECTED",
      }),
    ).toBe(false);
  });

  it("keeps the prescription and the alternative as separate facts", () => {
    const supplied = { ...base, approvalStatus: "APPROVED" as const,
      finalSuppliedCanonicalKitId: "HEALTHY_9" };
    // The prescribed kit is still recoverable after supply.
    expect(supplied.prescribedCanonicalKitId).toBe("META_B");
    expect(supplied.prescribedSourceIdentifierSnapshot).toBe("PRO FACT META B");
    expect(supplied.finalSuppliedCanonicalKitId).not.toBe(
      supplied.prescribedCanonicalKitId,
    );
  });
});
