import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// Regression: the cart used to reset "Buying now" to the full pending quantity
// after every save, so a second click on Save recorded every remaining kit as
// purchased. Buying now must start at 0 on load and after each save.
const PANEL = readFileSync(
  path.resolve(__dirname, "../../apps/patient-portal/src/components/commerce/CartPurchasePanel.tsx"),
  "utf8",
);

describe("cart purchase panel never pre-selects boxes", () => {
  it("initialises and resets buying-now to 0, not the pending quantity", () => {
    expect(PANEL).toMatch(/setBuyNow\(Object\.fromEntries\(data\.lines\.map\(\(l\) => \[l\.kitId, 0\]\)\)\)/);
    expect(PANEL).not.toMatch(/\[l\.kitId, l\.remainingBoxes\]/);
  });
});
