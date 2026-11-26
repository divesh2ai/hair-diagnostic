import { Prisma, type PrismaClient } from "@prisma/client";
import { DEFAULT_KIT_QUANTITY } from "@/lib/commerce/kitQuantity";
import { resolveKitIdentity } from "@/lib/commerce/kitIdentity";
import { getKitPrice } from "@/lib/commerce/kitPricing";

// Purchase progress for the Patient Order Summary: how many prescribed boxes
// were bought (recorded on the cart) and how many remain pending for the next
// follow-up. Read-only; uses the same counting rule as deriveLineState:
// purchased = PURCHASE_CONFIRMED_BY_CLINIC − REFUNDED (never below 0).

export interface PurchaseProgress {
  purchasedBoxes: number;
  pendingBoxes: number;
  /** Value of the purchased boxes at the approved price; null if any is unpriced. */
  purchasedValueInr: number | null;
  /** Kits with boxes still to buy, in prescription order. */
  pendingKits: { kitId: string; boxes: number }[];
}

type Tx = Pick<PrismaClient, "$queryRaw">;
type LineAgg = { prescribed: number; purchased: number };

/** kitOrderIntentId → kitId → {prescribed, purchased}. Empty when not provisioned. */
export async function loadPurchaseLines(tx: Tx, intentIds: string[]): Promise<Map<string, Map<string, LineAgg>>> {
  const out = new Map<string, Map<string, LineAgg>>();
  if (intentIds.length === 0) return out;
  // Environments without the purchase ledger simply show nothing purchased.
  const [{ present }] = await tx.$queryRaw<{ present: boolean }[]>`
    SELECT to_regclass('"KitPurchaseLine"') IS NOT NULL AND to_regclass('"KitPurchaseEvent"') IS NOT NULL AS present`;
  if (!present) return out;
  const rows = await tx.$queryRaw<{ intentId: string; kitId: string; prescribed: number; purchased: number }[]>`
    SELECT l."kitOrderIntentId" AS "intentId", l."kitId", l."recommendedBoxes"::int AS prescribed,
      GREATEST(0,
        COALESCE(SUM(e.boxes) FILTER (WHERE e."eventType"::text = 'PURCHASE_CONFIRMED_BY_CLINIC'), 0)
        - COALESCE(SUM(e.boxes) FILTER (WHERE e."eventType"::text = 'REFUNDED'), 0))::int AS purchased
    FROM "KitPurchaseLine" l
    LEFT JOIN "KitPurchaseEvent" e ON e."kitPurchaseLineId" = l.id
    WHERE l."kitOrderIntentId" IN (${Prisma.join(intentIds)})
    GROUP BY 1, 2, 3`;
  for (const r of rows) {
    if (!out.has(r.intentId)) out.set(r.intentId, new Map());
    out.get(r.intentId)!.set(r.kitId, { prescribed: r.prescribed, purchased: r.purchased });
  }
  return out;
}

/**
 * Approved unit price for a kit as stored on an order. Orders store either the
 * printed kit name ("PRO FACT RWL SHIELD") or the canonical id; both resolve
 * through the exact-name alias table. null when unresolved or not approved.
 */
export function unitPriceInr(kitId: string): number | null {
  const id = resolveKitIdentity(kitId);
  if (id.status !== "RESOLVED" || !id.canonicalKitId) return null;
  const price = getKitPrice(id.canonicalKitId);
  return price.status === "PRICE_APPROVED" && price.amountMinor != null ? price.amountMinor / 100 : null;
}

/** Progress for one order. Kits with no saved line count as fully pending. */
export function purchaseProgressFor(kitIds: string[], lines: Map<string, LineAgg> | undefined): PurchaseProgress {
  let purchasedBoxes = 0;
  let pendingBoxes = 0;
  let value: number | null = 0;
  const pendingKits: { kitId: string; boxes: number }[] = [];
  for (const kitId of kitIds) {
    const line = lines?.get(kitId);
    const prescribed = line?.prescribed ?? DEFAULT_KIT_QUANTITY;
    const purchased = Math.min(prescribed, line?.purchased ?? 0);
    purchasedBoxes += purchased;
    const left = Math.max(0, prescribed - purchased);
    pendingBoxes += left;
    if (left > 0) pendingKits.push({ kitId, boxes: left });
    if (purchased > 0) {
      const unit = unitPriceInr(kitId);
      value = unit == null || value == null ? null : value + unit * purchased;
    }
  }
  return { purchasedBoxes, pendingBoxes, purchasedValueInr: value, pendingKits };
}
