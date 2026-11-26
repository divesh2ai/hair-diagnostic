import { describe, expect, it } from "vitest";
import { resolveKitIdentity } from "../../apps/patient-portal/src/lib/commerce/kitIdentity";
import { getKitPrice } from "../../apps/patient-portal/src/lib/commerce/kitPricing";

// Regression: the engine prescribes "PRO FACT THYROID CARE"; with no alias the
// cart showed "Price to be confirmed" and suppressed the whole order total.
describe("Pro Fact Thyroid Care is priced in the cart", () => {
  it("resolves the engine spelling to the approved ₹1,605 price", () => {
    const id = resolveKitIdentity("PRO FACT THYROID CARE");
    expect(id).toMatchObject({ status: "RESOLVED", canonicalKitId: "PRO_FACT_THYROID_CARE" });
    expect(getKitPrice("PRO_FACT_THYROID_CARE")).toMatchObject({ status: "PRICE_APPROVED", amountMinor: 160500 });
  });
  it("does not price the unconfirmed veg spelling", () => {
    expect(resolveKitIdentity("PRO FACT THYROID CARE VEG").status).toBe("UNRESOLVED");
  });
});

// 2026-11-25: every engine spelling the clinic's "Hair Product price.xlsx"
// names on its own row now prices in the cart at the sheet figure.
describe("engine kit names priced from the 2026-11-25 sheet", () => {
  it.each([
    ["HAIR FACT ALOPECIA AREATA", "ALOPECIA_AREATA", 3295],
    ["HEALTHY - 9", "HEALTHY_9", 1351],
    ["EARLY GREYING CARE GOLD", "EARLY_GREYING_CARE_GOLD", 3649],
    ["HAIR FACT HAIR BREAKAGE REPAIR(HBR)", "HBR", 2895],
    ["OXIDATIVE STRESS", "OXIDATIVE_STRESS", 3651],
    ["HAIR FACT TE GOLD", "TE_GOLD", 3116],
    ["HAIR FACT TE GOLD VEG", "TE_GOLD_VEG", 3516],
    ["HAIR FACT PERI MENOPAUSE VEG", "PERI_MENOPAUSE_VEG", 3745],
    ["PRO FACT GI GOLD", "GI_GOLD", 3651],
    ["PHENOTYPE INFLAMATION", "PHENOTYPE_INFLAMMATION", 3495],
    ["PRO IMMUNE GOLD", "PRO_IMMUNE_GOLD", 2638],
    ["HAIR FACT FREQUENT FLYERS", "FREQUENT_FLYERS", 3542],
    ["PRO FACT META B HYPOTHYROID", "META_B_HYPOTHYROID", 2415],
  ])("%s → %s at ₹%i", (raw, canonical, rupees) => {
    expect(resolveKitIdentity(raw)).toMatchObject({ status: "RESOLVED", canonicalKitId: canonical });
    expect(getKitPrice(canonical)).toMatchObject({ status: "PRICE_APPROVED", amountMinor: rupees * 100 });
  });
});

describe("kits added from the 2026-11-25 sheet as their own products", () => {
  it.each([
    ["F-PCOS -1", "F_PCOS_1", 1686],
    ["F-PCOS VEG -1", "F_PCOS_VEG_1", 2215],
    ["EARLY GREYING CARE VEG", "EARLY_GREYING_CARE_2_VEG", 2233],
    ["PRO FACT META B POSTMENOPAUSE", "META_B_POST_M_2", 3347],
    ["PRO FACT META B MENOPAUSE", "META_B_MENOPAUSE", 3347],
    ["PRO FACT POST HYSTERECTOMY RESET", "POST_HYSTERECTOMY_RESET", 6629],
    ["PRO FACT META B POSTMENOPAUSE VEG", "POST_MENOPAUSE_VEG", 2142],
    ["HEALTHY-9", "HEALTHY_9", 1351],
    ["MPHL PLUS", "MPHL", 3655],
    ["FPHL PLUS", "FPHL", 3601],
    ["PRO FACT GI GOLD VEG", "GI_GOLD_VEG", 3651],
    ["FPHL VEG", "FPHL_VEG", 3601],
  ])("%s → %s at ₹%i", (raw, canonical, rupees) => {
    expect(resolveKitIdentity(raw)).toMatchObject({ status: "RESOLVED", canonicalKitId: canonical });
    expect(getKitPrice(canonical)).toMatchObject({ status: "PRICE_APPROVED", amountMinor: rupees * 100 });
  });
  it("keeps the clinic-confirmed exceptions unchanged", () => {
    expect(getKitPrice("PRO_IMMUNE_5_VEG").amountMinor).toBe(269200);
    expect(getKitPrice("IRON_UP_GOLD").amountMinor).toBe(204200);
  });
});
