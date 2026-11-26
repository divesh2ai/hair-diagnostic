import { describe, it, expect } from "vitest";

import {
  resolveKitIdentity,
  APPROVED_KIT_ALIASES,
  CANONICAL_KIT_IDS,
} from "@/lib/commerce/kitIdentity";
import {
  getKitPrice,
  APPROVED_KIT_PRICES_MINOR,
  rupeesToMinor,
  type KitPrice,
} from "@/lib/commerce/kitPricing";
import { KIT_PRICE_INR } from "@/lib/pricing/kitPrices";
import {
  canSellToPatient,
  evaluateKitForPatientSale,
  evaluateOrderForPatientCharge,
} from "@/lib/commerce/sellability";
import { getKitInfo } from "@hairos/packages/registries/kits/info";

// Helpers for the combined matrix: build a price of a given state directly,
// so sellability can be exercised against PRICE_APPROVED even though no kit
// is approved in the repository today.
const approvedPrice = (minor: number): KitPrice => ({
  status: "PRICE_APPROVED",
  amountMinor: minor,
  currency: "INR",
  source: "APPROVED_MRP",
});
const presentPrice = (minor: number): KitPrice => ({
  status: "PRICE_PRESENT",
  amountMinor: minor,
  currency: "INR",
  source: "REPOSITORY_PLACEHOLDER",
});
const missingPrice = (): KitPrice => ({
  status: "PRICE_MISSING",
  amountMinor: null,
  currency: "INR",
  source: "NONE",
});

describe("kit identity", () => {
  it("1. resolves an exact canonical id and an approved alias", () => {
    const exact = resolveKitIdentity("TE_GOLD");
    expect(exact.status).toBe("RESOLVED");
    expect(exact.canonicalKitId).toBe("TE_GOLD");
    expect(exact.resolutionMethod).toBe("EXACT_CANONICAL");

    const aliased = resolveKitIdentity("PHENOTYPE INFLAMATION");
    expect(aliased.status).toBe("RESOLVED");
    expect(aliased.canonicalKitId).toBe("PHENOTYPE_INFLAMMATION");
    expect(aliased.resolutionMethod).toBe("APPROVED_ALIAS");
  });

  it("2. resolves PRO FACT META B PCOS to canonical PCOS via an approved alias", () => {
    // Doctor-confirmed 2026-09-28: this raw label names the single PCOS 6 (veg)
    // product. It moved from IDENTIFIERS_REQUIRING_REVIEW to an explicit
    // approved alias, so it now resolves — by exact-table lookup, not fuzzy
    // matching.
    const id = resolveKitIdentity("PRO FACT META B PCOS");
    expect(id.status).toBe("RESOLVED");
    expect(id.canonicalKitId).toBe("PCOS");
    expect(id.resolutionMethod).toBe("APPROVED_ALIAS");
  });

  it("2a. leaves a genuinely unaliased clinical spelling unresolved", () => {
    // The exact-match rule still holds for everything not explicitly approved.
    const id = resolveKitIdentity("HAIR FACT POST MENOPAUSE VEG");
    expect(id.status).toBe("UNRESOLVED");
    expect(id.canonicalKitId).toBeNull();
    expect(id.resolutionMethod).toBe("NONE");
  });

  it("2b. resolution is the approved table, not the registry normaliser", () => {
    // The registry's normaliser resolves the label to the veg PCOS kit; the
    // approved alias now points at the SAME canonical, but by an explicit
    // exact-match entry (APPROVED_ALIAS), never by normalisation. The proof is
    // that near-miss spellings the normaliser would accept still do not sell —
    // see test 2c.
    expect(getKitInfo("PRO FACT META B PCOS")?.displayName).toBe(
      "PRO FACT META B - PCOS 6 (veg)",
    );
    const id = resolveKitIdentity("PRO FACT META B PCOS");
    expect(id.canonicalKitId).toBe("PCOS");
    expect(id.resolutionMethod).toBe("APPROVED_ALIAS");
  });

  it("2c. refuses every near-miss spelling rather than guessing", () => {
    for (const near of [
      "PRO FACT META B PCOS 6",
      "PRO_FACT_META_B_PCOS",
      "META B PCOS",
      "PCOS 6 (veg)",
    ]) {
      expect(resolveKitIdentity(near).status).toBe("UNRESOLVED");
    }
    // The bare canonical id still resolves — this is not a blanket ban on PCOS.
    expect(resolveKitIdentity("PCOS").status).toBe("RESOLVED");
  });

  it("3. resolves POST_HYSTERECTOMY_RESET now that the clinic priced it (2026-11-26)", () => {
    const id = resolveKitIdentity("POST_HYSTERECTOMY_RESET");
    expect(id.status).toBe("RESOLVED");
    expect(resolveKitIdentity("PRO FACT POST HYSTERECTOMY RESET").canonicalKitId).toBe("POST_HYSTERECTOMY_RESET");
    expect(id.canonicalKitId).toBe("POST_HYSTERECTOMY_RESET");
    expect(CANONICAL_KIT_IDS).toContain("POST_HYSTERECTOMY_RESET");
  });

  it("4. preserves the raw identifier verbatim on every outcome", () => {
    expect(
      resolveKitIdentity("PHENOTYPE INFLAMATION").sourceIdentifierSnapshot,
    ).toBe("PHENOTYPE INFLAMATION");
    expect(
      resolveKitIdentity("PRO FACT META B PCOS").sourceIdentifierSnapshot,
    ).toBe("PRO FACT META B PCOS");
    // The canonical form never overwrites the source.
    const aliased = resolveKitIdentity("PHENOTYPE INFLAMATION");
    expect(aliased.sourceIdentifierSnapshot).not.toBe(aliased.canonicalKitId);
  });

  it("4b. keeps the approved alias list to exactly the 28 approved entries", () => {
    // 1 pre-existing (PHENOTYPE INFLAMATION) + 8 added 2026-09-08 + 1 added
    // 2026-09-09 (HAIR FACT TTM (OCD), the 12th pair's canonical side) + 2
    // added 2026-09-19, doctor-confirmed (drfact-mumbai): "PRO FACT META B" →
    // META_B and "PRO IMMUNE VEG" → PRO_IMMUNE_5_VEG, the clinical spellings
    // for the two kits newly approved for patient sale + 1 added 2026-09-28,
    // doctor-confirmed (drfact-mumbai): "FH WELL 3" → FH_WELL_3. Commercial
    // identity is still EXACT-MATCH ONLY — this table simply has one more
    // entry, and the list is still pinned here so nothing else can be added
    // silently.
    expect(Object.keys(APPROVED_KIT_ALIASES).sort()).toEqual(
      [
        "PHENOTYPE INFLAMATION",
        "HAIR FACT TE GOLD",
        "IRON UP GOLD",
        "PRO FACT GI GOLD",
        "PRO IMMUNE GOLD",
        "RAPID WEIGHT LOSS SHIELD",
        "HAIR FACT NIGHT SHIFT",
        "HAIR FACT FREQUENT FLYERS",
        "PRO FACT META B HYPOTHYROID",
        "HAIR FACT TTM (OCD)",
        "PRO FACT META B",
        "PRO IMMUNE VEG",
        "FH WELL 3",
        "PRO FACT META B PCOS",
        "HAIR FACT HAIR BREAKAGE REPAIR (HBR)",
        "HAIR FACT PERI MENOPAUSE",
        "HAIR FACT PERI MENOPAUSE VEG",
        "HAIR FACT TE GOLD VEG",
        // Added 2026-11-25: engine spelling of PRO_FACT_THYROID_CARE (price already approved).
        "PRO FACT THYROID CARE",
        // Added 2026-11-25 against "Hair Product price.xlsx".
        "HAIR FACT ALOPECIA AREATA",
        "HEALTHY - 9",
        "EARLY GREYING CARE GOLD",
        "HAIR FACT HAIR BREAKAGE REPAIR(HBR)",
        "OXIDATIVE STRESS",
        "F-PCOS -1",
        "F-PCOS VEG -1",
        "EARLY GREYING CARE VEG",
        "PRO FACT META B POSTMENOPAUSE",
        // Clinic-confirmed 2026-11-26: priced as Post M 2.
        "PRO FACT META B MENOPAUSE",
        "PRO FACT POST HYSTERECTOMY RESET",
        "PRO FACT META B POSTMENOPAUSE VEG",
        "HEALTHY-9",
        "MPHL PLUS",
        "FPHL PLUS",
        "PRO FACT GI GOLD VEG",
        "FPHL VEG",
      ].sort(),
    );
  });
});

describe("kit pricing authority", () => {
  it("5. reports PRICE_MISSING without substituting a default", () => {
    const p = getKitPrice("NOT_A_REAL_KIT");
    expect(p.status).toBe("PRICE_MISSING");
    expect(p.amountMinor).toBeNull();
    // The legacy helper would have answered Rs 5,500 here.
    expect(p.amountMinor).not.toBe(rupeesToMinor(5500));
  });

  it("6. reports repository figures as PRICE_PRESENT in minor units", () => {
    // POST_MENOPAUSE: ₹3,347 is its KIT_PRICE_INR MRP, deliberately kept as an
    // MRP distinct from an approved charge — a placeholder, not an approved
    // price, so this kit stays PRICE_PRESENT. (ALOPECIA_AREATA was the prior
    // example here until it was approved for patient sale on 2026-10-15.)
    const p = getKitPrice("POST_MENOPAUSE");
    expect(p.status).toBe("PRICE_PRESENT");
    expect(p.amountMinor).toBe(rupeesToMinor(3347));
    expect(Number.isInteger(p.amountMinor)).toBe(true);
    expect(p.source).toBe("REPOSITORY_PLACEHOLDER");
  });

  // Was "PRICE_APPROVED is 0/30" until the governed budget-substitution
  // feature reconciled 18 kits against "KIT ALTERNATE PRICE.xlsx"
  // (2026-09-08) — see docs/kit-price-reconciliation-2026-09-08.md and
  // tests/commerce/budget-substitution.test.ts for the substitution-specific
  // coverage. Every OTHER canonical kit stays exactly as before: unpriced.
  const RECONCILED_2026_09_08 = [
    "PHENOTYPE_INFLAMMATION",
    "MPHL",
    "FPHL",
    "META_B_HYPOTHYROID",
    "TE_GOLD",
    "IRON_UP_GOLD",
    "GI_GOLD",
    "PRO_IMMUNE_GOLD",
    "RWL_SHIELD",
    "NIGHT_SHIFT",
    "FREQUENT_FLYERS",
    "TTM_SUPPORT",
    "PRO_IMMUNE_1",
    "M4_PLUS",
    "F4_PLUS",
    "HYPOTHYROID_2",
    "SHED_CONTROL",
    // IRON_UP_1 retired from the active catalogue 2026-10-14 (final pricing
    // decision) — no longer an approved price.
    "GI_HEALTH_1",
    "STRESS_BUST_3",
  ];

  // Approved 2026-09-19, doctor-confirmed (drfact-mumbai): two kits approved
  // for direct patient sale (not as budget alternatives) — META_B at ₹3,018
  // and PRO_IMMUNE_5_VEG at ₹2,692. Kept as their own list so the reason each
  // kit carries a price stays legible, and so "nothing else" below still means
  // exactly the union of the two governance decisions.
  const APPROVED_2026_09_19 = ["META_B", "PRO_IMMUNE_5_VEG"];

  // Approved 2026-09-28, doctor-confirmed (drfact-mumbai): FH_WELL_3 at ₹3,394
  // (promoted from PRICE_PRESENT), PCOS raised to ₹3,009 and cleared for patient
  // sale (its "PRO FACT META B PCOS" spelling promoted from a review hold to an
  // approved alias), and HBR cleared at the sheet's ₹2,854 (its "HAIR FACT HAIR
  // BREAKAGE REPAIR (HBR)" spelling added as an approved alias). Its own list
  // for the same reason as the 2026-09-19 pair — so "nothing else" below stays
  // the exact union of the governance decisions.
  const APPROVED_2026_09_28 = [
    "FH_WELL_3",
    "PCOS",
    "HBR",
    // Peri-menopause (base + veg) and TE Gold veg — the veg labels aliased to
    // their distinct veg SKUs, not collapsed onto the base.
    "PERI_MENOPAUSE",
    "PERI_MENOPAUSE_VEG",
    "TE_GOLD_VEG",
  ];

  // LACTIHEALTH approved for patient sale at ₹2,006 (commit 145a22a); its veg
  // variant LACTIHEALTH_VEG priced distinctly at ₹2,454 (commit a83de11). Both
  // are present in APPROVED_KIT_PRICES_MINOR and resolve to PRICE_APPROVED; this
  // list keeps the test's expected union in step with those approved records.
  const APPROVED_LACTIHEALTH = ["LACTIHEALTH", "LACTIHEALTH_VEG"];

  // 2026-10-15: META_B_HYPOTHYROID_VEG was the one veg variant missing from the
  // approved list though its non-veg sibling (META_B_HYPOTHYROID) and every
  // other veg variant were approved — a vegetarian hypothyroid order could not
  // be totalled ("Pricing requires confirmation"). Added at its retained
  // ₹2,316 figure, same treatment as the other veg variants.
  // Plus five kits that were orderable with a displayed MRP but no approved
  // charge (so their orders could not total); clinic-confirmed for patient sale
  // at their MRP. POST_MENOPAUSE / POST_MENOPAUSE_VEG intentionally excluded —
  // their MRP stays distinct from an approved charge.
  const APPROVED_2026_10_15 = [
    "META_B_HYPOTHYROID_VEG",
    "OXIDATIVE_STRESS",
    "ALOPECIA_AREATA",
    "HEALTHY_9",
    "EARLY_GREYING_CARE_GOLD",
    "PRO_FACT_THYROID_CARE",
  ];

  it("7. approves exactly the reconciled + patient-sale kits — nothing else", () => {
    const approved = [
      ...RECONCILED_2026_09_08,
      ...APPROVED_2026_09_19,
      ...APPROVED_2026_09_28,
      ...APPROVED_LACTIHEALTH,
      ...APPROVED_2026_10_15,
      // Clinic sheet "Hair Product price.xlsx", 2026-11-25: separate products.
      "F_PCOS_1", "F_PCOS_VEG_1", "EARLY_GREYING_CARE_2_VEG", "META_B_POST_M_2",
      // Clinic, 2026-11-26: Meta B Menopause at the Post M 2 price.
      "META_B_MENOPAUSE",
      // Clinic, 2026-11-26.
      "POST_HYSTERECTOMY_RESET", "POST_MENOPAUSE_VEG", "GI_GOLD_VEG", "FPHL_VEG",
    ];
    expect(Object.keys(APPROVED_KIT_PRICES_MINOR).sort()).toEqual(
      [...approved].sort(),
    );
    for (const kitId of approved) {
      expect(getKitPrice(kitId).status).toBe("PRICE_APPROVED");
    }
    for (const kitId of CANONICAL_KIT_IDS) {
      if (approved.includes(kitId)) continue;
      expect(getKitPrice(kitId).status).not.toBe("PRICE_APPROVED");
    }
  });

  it("7b. never approves a protected UNCHANGED kit's price as a side effect", () => {
    // These kits were NOT among the doctor-confirmed patient-sale approvals;
    // they must stay unpriced. META_B is deliberately absent — approved
    // 2026-09-19 (APPROVED_2026_09_19); FH_WELL_3, PCOS, HBR, PERI_MENOPAUSE,
    // PERI_MENOPAUSE_VEG and TE_GOLD_VEG on 2026-09-28 (APPROVED_2026_09_28);
    // LACTIHEALTH (+ veg) subsequently (APPROVED_LACTIHEALTH); and
    // PRO_FACT_THYROID_CARE, EARLY_GREYING_CARE_GOLD, HEALTHY_9, ALOPECIA_AREATA
    // and OXIDATIVE_STRESS on 2026-10-15 (APPROVED_2026_10_15). Only the
    // POST_MENOPAUSE pair remained deliberately MRP-only; POST_MENOPAUSE_VEG
    // was clinic-approved 2026-11-26, so only POST_MENOPAUSE remains here and
    // it must still be unable to charge a patient.
    for (const kitId of ["POST_MENOPAUSE"]) {
      expect(getKitPrice(kitId).status).not.toBe("PRICE_APPROVED");
    }
  });

  it("7c. approves the TTM pair now that its workbook price was re-verified as present", () => {
    // Corrected 2026-09-09: the 2026-09-08 pass misread this cell as empty.
    expect(getKitPrice("TTM_SUPPORT").status).toBe("PRICE_APPROVED");
    expect(getKitPrice("TTM_SUPPORT").amountMinor).toBe(rupeesToMinor(2942));
    expect(getKitPrice("STRESS_BUST_3").status).toBe("PRICE_APPROVED");
    expect(getKitPrice("STRESS_BUST_3").amountMinor).toBe(rupeesToMinor(1558));
    expect(CANONICAL_KIT_IDS).toContain("STRESS_BUST_3");
  });

  it("7d. GI_GOLD's approved price matches the workbook exactly (2026-11-25 sheet: ₹3,651)", () => {
    expect(getKitPrice("GI_GOLD").amountMinor).toBe(rupeesToMinor(3651));
  });

  it("7e. EARLY_GREYING_CARE_GOLD is the clinic-confirmed ₹3,649/box, governed and identical across surfaces", () => {
    // User-confirmed MRP for Early Greying Care Gold is ₹3,647 per box. It must
    // resolve to that one governed figure wherever a surface asks for the
    // price — the doctor clinical order, the purchase tracker (whose
    // catalogUnitMinor is this same engine), the patient cart and the report —
    // and never via an invented fallback.
    const id = "EARLY_GREYING_CARE_GOLD";
    expect(CANONICAL_KIT_IDS).toContain(id);

    // Authoritative source — the governed approved table.
    expect(APPROVED_KIT_PRICES_MINOR[id]).toBe(rupeesToMinor(3649));
    const price = getKitPrice(id);
    expect(price.status).toBe("PRICE_APPROVED");
    expect(price.amountMinor).toBe(rupeesToMinor(3649)); // 364900 paise

    // Patient cart / purchase paths route through sellability → getKitPrice.
    const sale = evaluateKitForPatientSale(id);
    expect(sale.sellable).toBe(true);
    expect(sale.chargeableAmountMinor).toBe(rupeesToMinor(3649));
    const order = evaluateOrderForPatientCharge([id]);
    expect(order.chargeable).toBe(true);
    expect(order.totalAmountMinor).toBe(rupeesToMinor(3649));

    // The doctor add-list / estimate display map mirrors the governed figure,
    // so the doctor never sees a number that differs from the patient charge.
    expect(KIT_PRICE_INR[id]).toBe(3649);

    // Exact identity/variant: there is no separate veg variant to confuse it
    // with, and the canonical id resolves to itself.
    expect(CANONICAL_KIT_IDS).not.toContain("EARLY_GREYING_CARE_GOLD_VEG");
    expect(resolveKitIdentity(id).canonicalKitId).toBe(id);
  });
});

describe("combined sellability matrix", () => {
  const resolved = resolveKitIdentity("TE_GOLD");
  // A clinical spelling with no approved alias — the current UNRESOLVED example
  // now that PRO FACT META B PCOS has been promoted to an approved alias.
  const unresolved = resolveKitIdentity("HAIR FACT POST MENOPAUSE VEG");
  // No canonical kit is MISSING since 2026-11-26; build the state directly.
  const missing = { ...resolveKitIdentity("POST_HYSTERECTOMY_RESET"), status: "MISSING" as const };

  it("8. RESOLVED + PRICE_APPROVED is eligible", () => {
    const d = canSellToPatient({
      identity: resolved,
      price: approvedPrice(590000),
    });
    expect(d.sellable).toBe(true);
    expect(d.reasons).toEqual([]);
    expect(d.chargeableAmountMinor).toBe(590000);
  });

  it("9. RESOLVED + PRICE_PRESENT is blocked", () => {
    const d = canSellToPatient({ identity: resolved, price: presentPrice(590000) });
    expect(d.sellable).toBe(false);
    expect(d.reasons).toContain("PRICE_NOT_APPROVED");
    expect(d.chargeableAmountMinor).toBeNull();
  });

  it("10. RESOLVED + PRICE_MISSING is blocked", () => {
    const d = canSellToPatient({ identity: resolved, price: missingPrice() });
    expect(d.sellable).toBe(false);
    expect(d.reasons).toContain("PRICE_MISSING");
  });

  it("11. UNRESOLVED + PRICE_APPROVED is blocked", () => {
    const d = canSellToPatient({
      identity: unresolved,
      price: approvedPrice(640000),
    });
    expect(d.sellable).toBe(false);
    expect(d.reasons).toContain("KIT_IDENTITY_REQUIRES_REVIEW");
    expect(d.chargeableAmountMinor).toBeNull();
  });

  it("12. MISSING + PRICE_APPROVED is blocked", () => {
    const d = canSellToPatient({
      identity: missing,
      price: approvedPrice(500000),
    });
    expect(d.sellable).toBe(false);
    expect(d.reasons).toContain("KIT_NOT_IN_CATALOGUE");
  });

  it("12b. a disabled kit is blocked even when otherwise perfect", () => {
    const d = canSellToPatient({
      identity: resolved,
      price: approvedPrice(590000),
      active: false,
    });
    expect(d.sellable).toBe(false);
    expect(d.reasons).toContain("KIT_DISABLED");
  });
});

describe("patient charging boundary", () => {
  // Kits with NO approved price — i.e. every canonical kit except the 18
  // reconciled for budget substitution on 2026-09-08 (see the reconciliation
  // block above). These still cannot be charged; TE_GOLD/MPHL/FPHL etc. are
  // deliberately NOT used here any more, since reconciliation approved them.
  const STILL_UNAPPROVED = ["POST_MENOPAUSE"];

  it("13. a kit with no approved price still cannot produce a chargeable amount", () => {
    for (const kitId of STILL_UNAPPROVED) {
      const d = evaluateKitForPatientSale(kitId);
      expect(d.sellable).toBe(false);
      expect(d.chargeableAmountMinor).toBeNull();
    }
  });

  it("13b. an order of still-unapproved kits yields no total", () => {
    const order = evaluateOrderForPatientCharge(STILL_UNAPPROVED);
    expect(order.chargeable).toBe(false);
    expect(order.totalAmountMinor).toBeNull();
    expect(order.blockingReasons).toContain("PRICE_NOT_APPROVED");
  });

  it("13c. a reconciled canonical kit and its approved alternative are now chargeable", () => {
    // Proves the reconciliation actually took effect — not just that the
    // map has entries, but that the sellability gate honours them.
    const canonical = evaluateKitForPatientSale("MPHL");
    expect(canonical.sellable).toBe(true);
    expect(canonical.chargeableAmountMinor).toBe(365500);

    const alternative = evaluateKitForPatientSale("M4_PLUS");
    expect(alternative.sellable).toBe(true);
    expect(alternative.chargeableAmountMinor).toBe(169500);
  });

  it("13d. an order mixing reconciled kits totals correctly", () => {
    const order = evaluateOrderForPatientCharge(["MPHL", "M4_PLUS"]);
    expect(order.chargeable).toBe(true);
    expect(order.totalAmountMinor).toBe(365500 + 169500);
  });

  it("14. an unresolved identity cannot enter patient checkout", () => {
    const order = evaluateOrderForPatientCharge([
      "TE_GOLD",
      "HAIR FACT POST MENOPAUSE VEG",
    ]);
    expect(order.chargeable).toBe(false);
    expect(order.totalAmountMinor).toBeNull();
    expect(order.blockingReasons).toContain("KIT_IDENTITY_REQUIRES_REVIEW");

    // And the unresolved line carries no price of its own.
    const line = order.lines.find(
      (l) => l.sourceIdentifierSnapshot === "HAIR FACT POST MENOPAUSE VEG",
    );
    expect(line?.chargeableAmountMinor).toBeNull();
    expect(line?.canonicalKitId).toBeNull();
  });

  it("14b. an empty order is not chargeable", () => {
    const order = evaluateOrderForPatientCharge([]);
    expect(order.chargeable).toBe(false);
    expect(order.totalAmountMinor).toBeNull();
  });

  it("15. an internal reviewer can still see the reason and the raw id", () => {
    const d = evaluateKitForPatientSale("HAIR FACT POST MENOPAUSE VEG");
    expect(d.reasons).toContain("KIT_IDENTITY_REQUIRES_REVIEW");
    expect(d.sourceIdentifierSnapshot).toBe("HAIR FACT POST MENOPAUSE VEG");
    expect(d.identityStatus).toBe("UNRESOLVED");

    // A present-but-unapproved price stays visible to internal review as a
    // price STATUS, while remaining unchargeable.
    const priced = evaluateKitForPatientSale("POST_MENOPAUSE");
    expect(priced.priceStatus).toBe("PRICE_PRESENT");
    expect(priced.chargeableAmountMinor).toBeNull();
  });
});
