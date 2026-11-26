// Kit identity — the deterministic, explicit mapping from a raw clinical
// identifier to a canonical commercial kit.
//
// ══ WHY THIS EXISTS SEPARATELY FROM `getKitInfo` ════════════════════════════
//
// `getKitInfo` (packages/registries/kits/info) normalises its argument before
// looking it up: it uppercases, collapses every non-alphanumeric run to "_",
// and consults a variant/alias index. That is correct for RENDERING clinical
// content — a report should still find the right prose when the id arrives
// punctuated differently.
//
// It is NOT safe for deciding what to sell someone. Today:
//
//   getKitInfo("PRO FACT META B PCOS") -> "PRO FACT META B - PCOS 6 (veg)"
//
// The registry resolves that identifier to the vegetarian PCOS kit. Nobody has
// confirmed the prescription meant the vegetarian variant, and the commercial
// review deliberately left it UNRESOLVED. Selling against that answer would be
// substituting a product on the strength of a normalisation rule.
//
// So identity for COMMERCIAL purposes is decided here, from explicit tables
// only. No normalisation-based fallback, no similarity, no "closest match".
// An identifier is resolved because someone approved it, or it is not resolved.

/**
 * RESOLVED   — deterministically mapped to a canonical catalogue kit.
 * UNRESOLVED — the identifier exists but requires human identity review.
 * MISSING    — maps to a canonical kit that is not a sellable catalogue entry.
 */
export type KitIdentityStatus = "RESOLVED" | "UNRESOLVED" | "MISSING";

export type KitResolutionMethod =
  | "EXACT_CANONICAL"
  | "APPROVED_ALIAS"
  | "NONE";

export interface KitIdentity {
  /**
   * The identifier exactly as the clinical system supplied it. Never
   * overwritten with the canonical form — historical evidence outranks
   * tidiness, and a mis-approved alias is only discoverable if this survives.
   */
  sourceIdentifierSnapshot: string;
  status: KitIdentityStatus;
  /** Null unless status is RESOLVED or MISSING. */
  canonicalKitId: string | null;
  resolutionMethod: KitResolutionMethod;
}

/**
 * The canonical commercial catalogue: the 30 entry keys of the kit information
 * registry, whose header names `All Kits Info.docx` (authored by the
 * dermatology team) as its source.
 *
 * Listed explicitly rather than derived at runtime so that adding a kit to the
 * clinical registry cannot silently make it sellable.
 */
export const CANONICAL_KIT_IDS = Object.freeze([
  "ALOPECIA_AREATA",
  "EARLY_GREYING_CARE_GOLD",
  "FH_WELL_3",
  "FPHL",
  "FREQUENT_FLYERS",
  "GI_GOLD",
  "HBR",
  "HEALTHY_9",
  "IRON_UP_GOLD",
  "LACTIHEALTH",
  "LACTIHEALTH_VEG",
  "META_B",
  "META_B_HYPOTHYROID",
  "META_B_HYPOTHYROID_VEG",
  "MPHL",
  "NIGHT_SHIFT",
  "OXIDATIVE_STRESS",
  "PCOS",
  "PERI_MENOPAUSE",
  "PERI_MENOPAUSE_VEG",
  "PHENOTYPE_INFLAMMATION",
  "POST_HYSTERECTOMY_RESET",
  "POST_MENOPAUSE",
  "POST_MENOPAUSE_VEG",
  "PRO_FACT_THYROID_CARE",
  "PRO_IMMUNE_GOLD",
  "RWL_SHIELD",
  "TE_GOLD",
  "TE_GOLD_VEG",
  "TTM_SUPPORT",
  // Governed budget alternatives (approved 2026-09-08, "KIT ALTERNATE
  // PRICE.xlsx") — see lib/commerce/budgetSubstitution.ts for which canonical
  // kit(s) each one is an approved replacement for. Real, sellable SKUs of
  // their own, distinct from any similarly-named existing entry above (e.g.
  // GI_HEALTH_1 is NOT GI_GOLD, PRO_IMMUNE_1 is NOT PRO_IMMUNE_GOLD) — no
  // fuzzy or normalisation-based identity is used for these ids.
  "PRO_IMMUNE_1",
  "M4_PLUS",
  "F4_PLUS",
  "HYPOTHYROID_2",
  "SHED_CONTROL",
  // IRON_UP_1 retired from the active catalogue 2026-10-14 (final pricing
  // decision). Its clinical-registry entry and image asset are kept so
  // historical orders still resolve for rendering; it is no longer a sellable
  // canonical kit, an approved price, or a budget alternative.
  "GI_HEALTH_1",
  "STRESS_BUST_3",
  // "Pro Immune 5" veg variant — approved 2026-09-19, doctor-confirmed
  // (drfact-mumbai): the raw prescribed identifier "PRO IMMUNE VEG" names
  // this product, not PRO_IMMUNE_GOLD or PRO_IMMUNE_1 (both of which are
  // separate, already-canonical SKUs). See APPROVED_KIT_ALIASES below and
  // APPROVED_KIT_PRICES_MINOR in kitPricing.ts for its price.
  "PRO_IMMUNE_5_VEG",
  // Added 2026-11-25, clinic-confirmed against "Hair Product price.xlsx": each is
  // its own product on its own sheet row, deliberately NOT collapsed onto PCOS
  // (PCOS 6 veg, a different formulation and price), EARLY_GREYING_CARE_GOLD or
  // PERI_MENOPAUSE the way registries/kits/info.ts does for clinical display.
  "F_PCOS_1",
  "F_PCOS_VEG_1",
  "EARLY_GREYING_CARE_2_VEG",
  "META_B_POST_M_2",
  // Clinic-confirmed 2026-11-26: Meta B Menopause sells at the Post M 2 price
  // (₹3,347) but stays its own product, not collapsed onto META_B_POST_M_2.
  "META_B_MENOPAUSE",
  // Clinic-confirmed 2026-11-26: its own product, priced as GI Gold (₹3,651).
  "GI_GOLD_VEG",
  // Clinic-confirmed 2026-11-26: HAIR FACT FPHL Pro Veg, priced as FPHL Pro.
  "FPHL_VEG",
] as const);

export type CanonicalKitId = (typeof CANONICAL_KIT_IDS)[number];

const CANONICAL = new Set<string>(CANONICAL_KIT_IDS);

/**
 * Canonical kits that exist in the reference catalogue but are NOT offerable.
 *
 * Empty since 2026-11-26, when the clinic priced POST_HYSTERECTOMY_RESET
 * (₹6,629). Before that it had no price anywhere in the repository, and the
 * orderable catalogue `/api/kits` serves is keyed off the price table — so it
 * has never been listed. Recording it here makes that an explicit state
 * (MISSING) rather than an accident of a missing map entry.
 */
export const NON_SELLABLE_CANONICAL_KITS = Object.freeze(
  new Set<string>([]),
);

/**
 * Aliases a human has approved, keyed by the raw identifier exactly as stored.
 *
 * `PHENOTYPE INFLAMATION` is the legacy spelling (a single missing "M") of
 * `PHENOTYPE_INFLAMMATION`, confirmed 2026-09-03.
 *
 * Eight entries were added 2026-09-08, and a ninth ("HAIR FACT TTM (OCD)")
 * on 2026-09-09 once the governance sheet's price for its alternative was
 * re-verified as present (not empty, as the 2026-09-08 pass had read it) —
 * all as a prerequisite for the governed budget-substitution feature
 * (lib/commerce/budgetSubstitution.ts):
 * that feature needs to recognise the CANONICAL side of each approved pair,
 * and `src/packages/ai-engine/kit-scorer` — the engine every current and
 * historical consultation's `kitPhases[].kitId` actually comes from (see
 * e.g. `resolveKit.ts`, `buildKitSequence.ts`, `protocolSequencer.ts`) —
 * emits the long clinical spelling for every compound kit name, not the
 * short canonical key. `MPHL` / `FPHL` need no alias because the engine
 * already emits those bare.
 *
 * Each spelling below is the LITERAL `KitId` string constant read directly
 * from the kit-scorer source (not inferred, not normalised), and each
 * already carries an identical, unambiguous entry in
 * `src/packages/registries/kits/info.ts`'s `KIT_ID_TO_ENTRY` — the same
 * table the clinical report has used to render these exact spellings under
 * these exact canonical kits all along. None of the eight carries the
 * PRO-FACT-META-B-PCOS-shaped risk (a spelling whose normalised form could
 * silently resolve to the wrong SKU variant): every one of them names
 * exactly one product, with its veg/plus variant kept as a visibly distinct
 * KitId string.
 *
 * Adding to this map is a commercial decision, not a routine code change: an
 * entry here lets the system sell a product against an identifier that does
 * not name it verbatim. Anything not listed stays UNRESOLVED.
 */
export const APPROVED_KIT_ALIASES: Readonly<Record<string, CanonicalKitId>> =
  Object.freeze({
    "PHENOTYPE INFLAMATION": "PHENOTYPE_INFLAMMATION",
    "HAIR FACT TE GOLD": "TE_GOLD",
    "IRON UP GOLD": "IRON_UP_GOLD",
    "PRO FACT GI GOLD": "GI_GOLD",
    "PRO IMMUNE GOLD": "PRO_IMMUNE_GOLD",
    "RAPID WEIGHT LOSS SHIELD": "RWL_SHIELD",
    "HAIR FACT NIGHT SHIFT": "NIGHT_SHIFT",
    "HAIR FACT FREQUENT FLYERS": "FREQUENT_FLYERS",
    "PRO FACT META B HYPOTHYROID": "META_B_HYPOTHYROID",
    "HAIR FACT TTM (OCD)": "TTM_SUPPORT",
    // Approved 2026-09-19, doctor-confirmed (drfact-mumbai) — see the
    // CANONICAL_KIT_IDS comment above for PRO_IMMUNE_5_VEG.
    "PRO FACT META B": "META_B",
    "PRO IMMUNE VEG": "PRO_IMMUNE_5_VEG",
    // Approved 2026-09-28, doctor-confirmed (drfact-mumbai): the kit-scorer
    // emits the bare clinical spelling "FH WELL 3" (spaces, no underscores),
    // which is not the canonical key and carried no alias — so every cart
    // containing it resolved the line as UNRESOLVED, blanked its price, and
    // (because a cart cannot be part-priced) suppressed the whole order total.
    // This names exactly one product: canonical FH_WELL_3, its identical entry
    // in registries/kits/info.ts, and no veg/plus variant that a normaliser
    // could confuse it with. Price approved alongside in APPROVED_KIT_PRICES_MINOR.
    "FH WELL 3": "FH_WELL_3",
    // Approved 2026-09-28, doctor-confirmed (drfact-mumbai): "PRO FACT META B
    // PCOS" was previously held in IDENTIFIERS_REQUIRING_REVIEW because its
    // normalised form could resolve to a veg variant nobody had confirmed. The
    // clinic has now confirmed the prescription DOES mean the single PCOS 6
    // (veg) product — canonical PCOS, whose registry displayName is already
    // "PRO FACT META B - PCOS 6 (veg)" — so it is promoted from a review hold
    // to an explicit approved alias. Removed from IDENTIFIERS_REQUIRING_REVIEW
    // below; price approved in APPROVED_KIT_PRICES_MINOR.
    "PRO FACT META B PCOS": "PCOS",
    // Approved 2026-09-28, doctor-confirmed (drfact-mumbai): the Hair Breakage
    // Repair kit is prescribed as "HAIR FACT HAIR BREAKAGE REPAIR (HBR)" (the
    // only spelling present in KitOrderIntent.kitIds), which carried no alias —
    // so its carts showed no price and no total. This is the exact spelling the
    // registry's KIT_ID_TO_ENTRY already maps to canonical HBR. Price approved
    // in APPROVED_KIT_PRICES_MINOR at the sheet figure ₹2,854.
    "HAIR FACT HAIR BREAKAGE REPAIR (HBR)": "HBR",
    // Approved 2026-09-28, doctor-confirmed (drfact-mumbai). NOTE: unlike the
    // aliases above, these deliberately DIVERGE from the registry's
    // KIT_ID_TO_ENTRY, which collapses the veg spellings onto the non-veg base
    // ("HAIR FACT TE GOLD VEG" -> TE_GOLD, "HAIR FACT PERI MENOPAUSE VEG" ->
    // PERI_MENOPAUSE). A veg prescription must ship the veg SKU, so commercial
    // identity maps each veg label to its distinct veg canonical, keeping
    // veg/non-veg separate the way CANONICAL_KIT_IDS and the price table do.
    // Prices approved in APPROVED_KIT_PRICES_MINOR (PERI_MENOPAUSE 4196,
    // PERI_MENOPAUSE_VEG 3602, TE_GOLD_VEG 3394 rupees — the veg figures revised
    // 2026-09-28 to prices distinct from their base kits).
    "HAIR FACT PERI MENOPAUSE": "PERI_MENOPAUSE",
    "HAIR FACT PERI MENOPAUSE VEG": "PERI_MENOPAUSE_VEG",
    "HAIR FACT TE GOLD VEG": "TE_GOLD_VEG",
    // Approved 2026-11-25 (clinic QA on the Tressez cart): the kit-scorer emits
    // "PRO FACT THYROID CARE" for hyperthyroid patients, which carried no alias,
    // so the cart showed "Price to be confirmed" and no order total. This is the
    // exact spelling registries/kits/info.ts maps to canonical
    // PRO_FACT_THYROID_CARE, whose price (₹1,605) is already approved in
    // APPROVED_KIT_PRICES_MINOR. Only the non-veg spelling is aliased: no veg
    // SKU/price is confirmed, so "PRO FACT THYROID CARE VEG" stays UNRESOLVED.
    "PRO FACT THYROID CARE": "PRO_FACT_THYROID_CARE",
    // Approved 2026-11-25 against the clinic's "Hair Product price.xlsx": exact
    // kit-scorer spellings whose product is named on its own sheet row and is
    // mapped to the same canonical by registries/kits/info.ts. Before this each
    // showed "Price to be confirmed" and blocked the cart total.
    "HAIR FACT ALOPECIA AREATA": "ALOPECIA_AREATA", // sheet: HAIRFACT ALOPECIA AREATA ₹3,295
    "HEALTHY - 9": "HEALTHY_9", // sheet: HEALTHY - 9 ₹1,351
    "EARLY GREYING CARE GOLD": "EARLY_GREYING_CARE_GOLD", // sheet ₹3,649
    "HAIR FACT HAIR BREAKAGE REPAIR(HBR)": "HBR", // engine spelling (no space); sheet ₹2,895
    "OXIDATIVE STRESS": "OXIDATIVE_STRESS", // sheet: PROFACT OXIDATIVE STRESS PHENOTYPE ₹3,651
    // Clinic-confirmed 2026-11-25 as their own kits (see CANONICAL_KIT_IDS).
    "F-PCOS -1": "F_PCOS_1", // sheet: F-PCOS - 1 ₹1,686
    "F-PCOS VEG -1": "F_PCOS_VEG_1", // sheet: F-PCOS VEG-1 ₹2,215
    "EARLY GREYING CARE VEG": "EARLY_GREYING_CARE_2_VEG", // sheet: EARLY GREYING CARE 2 VEG ₹2,233
    "PRO FACT META B POSTMENOPAUSE": "META_B_POST_M_2", // sheet: PRO FACT META B - POST M 2 ₹3,347
    "PRO FACT META B MENOPAUSE": "META_B_MENOPAUSE", // clinic 2026-11-26: priced as Post M 2, ₹3,347
    "PRO FACT POST HYSTERECTOMY RESET": "POST_HYSTERECTOMY_RESET", // clinic 2026-11-26: ₹6,629
    "PRO FACT META B POSTMENOPAUSE VEG": "POST_MENOPAUSE_VEG", // clinic 2026-11-26: ₹2,142
    // Spelling the condition registry emits (conditionKitRegistry.ts), no spaces.
    "HEALTHY-9": "HEALTHY_9",
    // Clinic 2026-11-26: the PLUS spellings are HAIR FACT MPHL Pro / FPHL Pro.
    "MPHL PLUS": "MPHL", // ₹3,655
    "FPHL PLUS": "FPHL", // ₹3,601
    "PRO FACT GI GOLD VEG": "GI_GOLD_VEG", // clinic 2026-11-26: ₹3,651
    "FPHL VEG": "FPHL_VEG", // HAIR FACT FPHL Pro Veg, clinic 2026-11-26: ₹3,601
  });

/**
 * Identifiers explicitly withheld from resolution pending commercial review.
 *
 * The mechanism is retained (a review hold outranks every resolution rule in
 * `resolveKitIdentity`) even though it is currently empty: it is where the next
 * ambiguous identifier goes, and keeping it exported means callers and tests do
 * not churn when one is added.
 *
 * Was `["PRO FACT META B PCOS"]` — held because its normalised form could
 * resolve to a veg variant nobody had confirmed. The clinic confirmed on
 * 2026-09-28 that it names the single PCOS 6 (veg) product, so it moved to an
 * explicit entry in `APPROVED_KIT_ALIASES` above (→ canonical `PCOS`) rather
 * than staying a normalisation guess. This is an approval of that exact
 * spelling, not a relaxation of the exact-match rule: any other unlisted
 * identifier still resolves UNRESOLVED.
 */
export const IDENTIFIERS_REQUIRING_REVIEW = Object.freeze(new Set<string>([]));

/**
 * Resolve a raw clinical identifier to a canonical commercial kit.
 *
 * Exact lookups only, in a fixed order. There is deliberately no fallback that
 * inspects the shape of an unknown identifier.
 */
export function resolveKitIdentity(rawIdentifier: string): KitIdentity {
  const source = rawIdentifier;
  const trimmed = rawIdentifier.trim();

  const unresolved = (): KitIdentity => ({
    sourceIdentifierSnapshot: source,
    status: "UNRESOLVED",
    canonicalKitId: null,
    resolutionMethod: "NONE",
  });

  // Held for review outranks every other rule, including an exact match.
  if (IDENTIFIERS_REQUIRING_REVIEW.has(trimmed)) return unresolved();

  let canonicalKitId: string | null = null;
  let resolutionMethod: KitResolutionMethod = "NONE";

  if (CANONICAL.has(trimmed)) {
    canonicalKitId = trimmed;
    resolutionMethod = "EXACT_CANONICAL";
  } else if (Object.prototype.hasOwnProperty.call(APPROVED_KIT_ALIASES, trimmed)) {
    canonicalKitId = APPROVED_KIT_ALIASES[trimmed];
    resolutionMethod = "APPROVED_ALIAS";
  } else {
    return unresolved();
  }

  // Resolved to a real kit that is nonetheless not offerable.
  if (NON_SELLABLE_CANONICAL_KITS.has(canonicalKitId)) {
    return {
      sourceIdentifierSnapshot: source,
      status: "MISSING",
      canonicalKitId,
      resolutionMethod,
    };
  }

  return {
    sourceIdentifierSnapshot: source,
    status: "RESOLVED",
    canonicalKitId,
    resolutionMethod,
  };
}
