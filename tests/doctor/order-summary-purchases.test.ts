import { describe, expect, it } from "vitest";
import { purchaseProgressFor } from "../../apps/patient-portal/src/lib/doctor/orderSummary/purchases";

describe("order summary purchase progress", () => {
  it("counts purchased boxes and keeps the rest pending, valued at approved prices", () => {
    const lines = new Map([
      ["RAPID WEIGHT LOSS SHIELD", { prescribed: 2, purchased: 2 }],
      ["PHENOTYPE INFLAMATION", { prescribed: 2, purchased: 1 }],
      ["PRO FACT META B", { prescribed: 2, purchased: 1 }],
      ["PRO IMMUNE VEG", { prescribed: 2, purchased: 0 }],
    ]);
    const p = purchaseProgressFor(["RAPID WEIGHT LOSS SHIELD", "PHENOTYPE INFLAMATION", "PRO FACT META B", "PRO IMMUNE VEG", "FPHL"], lines);
    expect(p).toEqual({ purchasedBoxes: 4, pendingBoxes: 6, purchasedValueInr: 2 * 4536 + 3495 + 3156,
      pendingKits: [
        { kitId: "PHENOTYPE INFLAMATION", boxes: 1 },
        { kitId: "PRO FACT META B", boxes: 1 },
        { kitId: "PRO IMMUNE VEG", boxes: 2 },
        { kitId: "FPHL", boxes: 2 },
      ],
    });
  });
  it("an order with nothing saved is fully pending", () => {
    expect(purchaseProgressFor(["FPHL", "MPHL"], undefined)).toEqual({ purchasedBoxes: 0, pendingBoxes: 4, purchasedValueInr: 0, pendingKits: [{ kitId: "FPHL", boxes: 2 }, { kitId: "MPHL", boxes: 2 }] });
  });
  it("value is unavailable when a purchased kit has no approved price", () => {
    const p = purchaseProgressFor(["PRO FACT META B MENOPAUSE"], new Map([["PRO FACT META B MENOPAUSE", { prescribed: 2, purchased: 1 }]]));
    expect(p).toEqual({ purchasedBoxes: 1, pendingBoxes: 1, purchasedValueInr: null, pendingKits: [{ kitId: "PRO FACT META B MENOPAUSE", boxes: 1 }] });
  });
});
