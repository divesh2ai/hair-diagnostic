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
