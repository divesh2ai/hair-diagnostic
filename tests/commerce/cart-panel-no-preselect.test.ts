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

describe("cart always shows persisted purchased and pending totals", () => {
  it("renders purchased-so-far and pending totals from the saved lines, not the current selection", () => {
    expect(PANEL).toContain('data-testid="cart-purchased-total"');
    expect(PANEL).toContain('data-testid="cart-pending-total"');
    expect(PANEL).toMatch(/pendingBoxesTotal = lines\.reduce\(\(s, l\) => s \+ l\.remainingBoxes, 0\)/);
  });
  it("hides the zero-save button once purchases exist", () => {
    expect(PANEL).toMatch(/purchasedBoxesTotal > 0 && selectedBoxes === 0 \?/);
  });
});

describe("purchase history lists the kits still pending", () => {
  it("shows each pending kit by name with its remaining boxes", () => {
    expect(PANEL).toContain('data-testid="cart-pending-kits"');
    expect(PANEL).toMatch(/pendingLines = lines\.filter\(\(l\) => l\.remainingBoxes > 0\)/);
    expect(PANEL).toMatch(/labelOf\(l\.kitId\)\}<\/td>\s*<td[^>]*>\{l\.remainingBoxes\}/);
  });
});
