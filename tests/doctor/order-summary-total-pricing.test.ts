import { describe, expect, it } from "vitest";
import { unitPriceInr } from "../../apps/patient-portal/src/lib/doctor/orderSummary/purchases";

// The summary Total used to look printed kit names up in a table keyed by
// canonical ids, so every Tressez order showed "Unavailable" and ₹0.
describe("order summary unit price", () => {
  it("prices printed kit names as stored on orders", () => {
    expect(unitPriceInr("RAPID WEIGHT LOSS SHIELD")).toBe(4536);
    expect(unitPriceInr("PRO FACT THYROID CARE")).not.toBeNull();
  });
  it("prices canonical ids too", () => {
    expect(unitPriceInr("RWL_SHIELD")).toBe(4536);
    expect(unitPriceInr("FPHL")).toBe(3601);
  });
  it("leaves unapproved or unknown kits unpriced, never a default", () => {
    expect(unitPriceInr("PRO FACT META B MENOPAUSE")).toBe(3347);
    expect(unitPriceInr("MYSTERY KIT")).toBeNull();
  });
});
