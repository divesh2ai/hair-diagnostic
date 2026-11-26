"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Loader2, Minus, Plus } from "lucide-react";

// THE cart purchase surface — the single place purchase quantities are
// recorded (patient link or clinic, same component). For every doctor-approved
// kit it shows: prescribed · bought earlier · buying now (0..pending stepper) ·
// pending for follow-up. Nothing is pre-selected: every kit starts at 0.
//
// Saving records the boxes bought now and keeps everything else pending for
// the next follow-up visit, in the database. There is no collection, receipt
// or payment step: the clinic orders and bills kits outside this system, so
// nothing here claims payment. The doctor-approved prescription is never
// edited from here.

export interface CartKit { kitId: string; label: string; unitMinor: number | null }
interface LineState {
  kitId: string; prescribedBoxes: number; purchasedBoxes: number;
  awaitingCollectionBoxes: number; externallyObtainedBoxes: number;
  remainingBoxes: number; open: boolean;
}
interface PurchaseRecord { kitId: string; boxes: number; occurredAt: string }

const money = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n / 100);

const MESSAGES: Record<string, string> = {
  PURCHASING_DISABLED: "Purchase recording is switched off in this environment.",
  purchase_not_provisioned: "Purchase tracking is not enabled in this environment yet.",
  quantity_exceeds_outstanding: "The pending quantity changed. Refresh and choose again.",
  plan_requires_review: "The plan has changed. The doctor must review and approve it first.",
  kit_requires_review: "A kit was stopped or substituted. Ask the doctor to review it.",
  idempotency_conflict: "This save conflicts with an earlier one. Refresh and try again.",
  ORDER_NOT_CHARGEABLE: "A selected kit has no approved price yet. Ask the clinic to confirm it.",
};

export function CartPurchasePanel({
  endpoint, kits, onChanged,
}: { endpoint: string; kits: CartKit[]; onChanged?: () => void }) {
  const [lines, setLines] = useState<LineState[]>([]);
  const [purchases, setPurchases] = useState<PurchaseRecord[]>([]);
  const [buyNow, setBuyNow] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  // What the last save recorded, shown as a confirmation so the selection box
  // resetting to 0 is not mistaken for "nothing was bought".
  const [justRecorded, setJustRecorded] = useState<{ items: { kitId: string; boxes: number }[]; amountMinor: number | null; pendingAfter: number } | null>(null);
  const key = useRef<string | null>(null);
  const inFlight = useRef(false);

  const apply = useCallback((data: { lines?: LineState[]; purchases?: PurchaseRecord[] }) => {
    if (data.lines) {
      setLines(data.lines);
      // "Buying now" always starts at 0 — on load AND after every save — so a
      // purchase is only ever recorded for boxes someone explicitly selected.
      // (Defaulting to the pending quantity meant a second click on Save
      // silently bought every remaining kit.)
      setBuyNow(Object.fromEntries(data.lines.map((l) => [l.kitId, 0])));
    }
    if (data.purchases) setPurchases(data.purchases);
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch(endpoint, { cache: "no-store" })
      .then(async (res) => {
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(MESSAGES[data.error] ?? "Could not load the purchase record. Refresh to try again.");
        if (!cancelled) apply(data);
      })
      .catch((err) => { if (!cancelled) setError(err instanceof Error ? err.message : "Could not load the purchase record."); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [endpoint, apply]);

  const priceOf = (kitId: string) => kits.find((k) => k.kitId === kitId)?.unitMinor ?? null;
  const labelOf = (kitId: string) => kits.find((k) => k.kitId === kitId)?.label ?? kitId;
  const total = lines.reduce((sum, l) => sum + (buyNow[l.kitId] ?? 0) * (priceOf(l.kitId) ?? 0), 0);
  const unpricedSelected = lines.some((l) => (buyNow[l.kitId] ?? 0) > 0 && priceOf(l.kitId) == null);
  const selectedBoxes = lines.reduce((s, l) => s + (buyNow[l.kitId] ?? 0), 0);
  const followUpBoxes = lines.reduce((s, l) => s + Math.max(0, l.remainingBoxes - (buyNow[l.kitId] ?? 0)), 0);
  const nothingLeft = lines.length > 0 && lines.every((l) => l.remainingBoxes === 0);
  // Persisted totals (from the database, survive a reload) — shown on every
  // visit so "Buying now (0)" is never read as "nothing was purchased".
  const boughtOf = (l: LineState) => l.purchasedBoxes + l.externallyObtainedBoxes + l.awaitingCollectionBoxes;
  const purchasedBoxesTotal = lines.reduce((s, l) => s + boughtOf(l), 0);
  const purchasedValue = lines.some((l) => boughtOf(l) > 0 && priceOf(l.kitId) == null)
    ? null : lines.reduce((s, l) => s + boughtOf(l) * (priceOf(l.kitId) ?? 0), 0);
  const pendingBoxesTotal = lines.reduce((s, l) => s + l.remainingBoxes, 0);
  const pendingLines = lines.filter((l) => l.remainingBoxes > 0);

  async function save() {
    if (inFlight.current) return;
    const selection = lines.map((l) => ({ kitId: l.kitId, boxes: buyNow[l.kitId] ?? 0 }));
    const signature = JSON.stringify(selection);
    // Keep the idempotency key across a lost response or refresh so a retry
    // returns the original record instead of recording the purchase twice.
    try {
      const saved = JSON.parse(sessionStorage.getItem(`cart-save:${endpoint}`) ?? "null");
      key.current = saved?.signature === signature ? saved.id : crypto.randomUUID();
      sessionStorage.setItem(`cart-save:${endpoint}`, JSON.stringify({ signature, id: key.current }));
    } catch { key.current ??= crypto.randomUUID(); }
    const pendingAfter = followUpBoxes;
    const recordedItems = selection.filter((i) => i.boxes > 0);
    const recordedAmount = unpricedSelected ? null : total;
    inFlight.current = true; setBusy(true); setError(null); setNotice(null);
    try {
      const res = await fetch(endpoint, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ selection, clientTransactionId: key.current }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(MESSAGES[data.error] ?? "Could not save. Retry — the same save will not be recorded twice.");
      key.current = null;
      try { sessionStorage.removeItem(`cart-save:${endpoint}`); } catch {}
      apply(data);
      if (recordedItems.length === 0) {
        setJustRecorded(null);
        setNotice("Saved. Nothing bought today — every prescribed kit is kept pending for the next follow-up.");
      } else {
        setJustRecorded({ items: recordedItems, amountMinor: recordedAmount, pendingAfter });
      }
      onChanged?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Connection lost. Retry the same save.");
    } finally {
      inFlight.current = false; setBusy(false);
    }
  }

  if (loading) return <p role="status" className="text-sm text-slate-600">Loading purchase record…</p>;

  return (
    <section aria-label="Purchase quantities" className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Choose what to buy today</h2>
        <p className="mt-1 text-sm text-slate-600">
          The doctor&apos;s prescription stays unchanged. Anything not bought today is kept pending
          for the next follow-up visit.
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
        <table className="w-full min-w-[30rem] text-sm">
          <thead className="bg-stone-50 text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-3 py-2 font-medium">Kit</th>
              <th className="px-3 py-2 text-right font-medium">Prescribed</th>
              <th className="px-3 py-2 text-right font-medium">Purchased</th>
              <th className="px-3 py-2 text-center font-medium">Buying now</th>
              <th className="px-3 py-2 text-right font-medium">Pending (follow-up)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {lines.map((l) => {
              const now = buyNow[l.kitId] ?? 0;
              const canEdit = l.open && l.remainingBoxes > 0 && !busy;
              const price = priceOf(l.kitId);
              return (
                <tr key={l.kitId} data-kit={l.kitId}>
                  <td className="px-3 py-3 align-top">
                    <p className="font-medium text-slate-900">{labelOf(l.kitId)}</p>
                    <p className="text-xs text-slate-500">
                      {price == null ? "Price to be confirmed by clinic" : `${money(price)} / box`}
                      {!l.open && " · stopped by doctor"}
                    </p>
                  </td>
                  <td className="px-3 py-3 text-right tabular-nums" data-col="prescribed">{l.prescribedBoxes}</td>
                  <td className="px-3 py-3 text-right tabular-nums" data-col="purchased">{l.purchasedBoxes + l.externallyObtainedBoxes + l.awaitingCollectionBoxes}</td>
                  <td className="px-3 py-3" data-col="buying-now">
                    <div className="flex items-center justify-center gap-1.5">
                      <button type="button" aria-label={`Buy one fewer ${labelOf(l.kitId)}`} disabled={!canEdit || now <= 0}
                        onClick={() => { key.current = null; setBuyNow((s) => ({ ...s, [l.kitId]: now - 1 })); }}
                        className="grid size-9 place-items-center rounded-md border border-stone-300 disabled:opacity-30">
                        <Minus className="size-4" aria-hidden />
                      </button>
                      <span className="w-8 text-center text-base font-semibold tabular-nums" aria-live="polite">{now}</span>
                      <button type="button" aria-label={`Buy one more ${labelOf(l.kitId)}`} disabled={!canEdit || now >= l.remainingBoxes}
                        onClick={() => { key.current = null; setBuyNow((s) => ({ ...s, [l.kitId]: now + 1 })); }}
                        className="grid size-9 place-items-center rounded-md border border-stone-300 disabled:opacity-30">
                        <Plus className="size-4" aria-hidden />
                      </button>
                    </div>
                  </td>
                  <td className="px-3 py-3 text-right tabular-nums" data-col="remaining">
                    <span className={Math.max(0, l.remainingBoxes - now) > 0 ? "font-semibold text-amber-700" : ""}>
                      {Math.max(0, l.remainingBoxes - now)}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {justRecorded && (
        <div role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900" data-testid="cart-just-recorded">
          <p className="font-semibold">
            Purchase recorded: {justRecorded.items.map((i) => `${labelOf(i.kitId)} × ${i.boxes}`).join(", ")}
            {justRecorded.amountMinor != null && ` · ${money(justRecorded.amountMinor)}`}
          </p>
          <p className="mt-0.5">
            {justRecorded.pendingAfter > 0
              ? `${justRecorded.pendingAfter} box${justRecorded.pendingAfter === 1 ? "" : "es"} kept pending for the next follow-up.`
              : "All prescribed boxes are now purchased."}
          </p>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3" data-testid="cart-ledger-summary">
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3">
          <p className="text-xs uppercase tracking-wide text-emerald-800">Purchased so far</p>
          <p className="mt-1 text-lg font-semibold tabular-nums text-emerald-900" data-testid="cart-purchased-total">
            {purchasedBoxesTotal} box{purchasedBoxesTotal === 1 ? "" : "es"}
            {purchasedBoxesTotal > 0 && purchasedValue != null && <span className="font-normal"> · {money(purchasedValue)}</span>}
          </p>
        </div>
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
          <p className="text-xs uppercase tracking-wide text-amber-800">Pending for follow-up</p>
          <p className="mt-1 text-lg font-semibold tabular-nums text-amber-900" data-testid="cart-pending-total">
            {pendingBoxesTotal} box{pendingBoxesTotal === 1 ? "" : "es"}
          </p>
        </div>
      </div>

      {nothingLeft ? (
        <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          Every prescribed kit has been purchased. Nothing is pending.
        </p>
      ) : (
        <div className="space-y-2 rounded-xl border border-stone-200 bg-stone-50 p-4">
          <div className="flex items-baseline justify-between">
            <span className="text-base text-slate-700">{purchasedBoxesTotal > 0 ? "Buying more now" : "Buying now"} ({selectedBoxes} box{selectedBoxes === 1 ? "" : "es"})</span>
            <span className="font-serif text-2xl tabular-nums text-slate-900" data-testid="cart-total">
              {unpricedSelected ? "Clinic to confirm" : money(total)}
            </span>
          </div>
          <p className="text-xs text-slate-600">
            {followUpBoxes > 0
              ? `After this save, ${followUpBoxes} box${followUpBoxes === 1 ? "" : "es"} will stay pending for the next follow-up.`
              : "All prescribed boxes are covered today."}
          </p>
          {purchasedBoxesTotal > 0 && selectedBoxes === 0 ? (
            // Purchases already recorded (this visit or earlier): no "nothing
            // bought today" button, which read as if they had been undone.
            // Pending boxes stay pending without another save.
            <p className="text-sm text-slate-600">Use + above only if the patient buys more boxes now.</p>
          ) : (
            <button type="button" onClick={() => void save()} disabled={busy}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-base font-medium text-white disabled:opacity-40">
              {busy && <Loader2 className="size-4 animate-spin" aria-hidden />}
              {selectedBoxes === 0 ? "Save — nothing bought today" : "Save purchase"}
            </button>
          )}
        </div>
      )}

      {notice && <p role="status" className="text-sm text-emerald-800">{notice}</p>}
      {error && <p role="alert" className="text-sm text-rose-700">{error}</p>}

      {purchases.length > 0 && (
        <details className="rounded-xl border border-stone-200 bg-white p-3" open>
          <summary className="cursor-pointer text-sm font-medium text-slate-800">Purchase history</summary>
          <table className="mt-2 w-full text-sm" data-testid="cart-purchase-history">
            <thead className="text-left text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="py-1.5 pr-3 font-medium">Date</th>
                <th className="py-1.5 pr-3 font-medium">Kit</th>
                <th className="py-1.5 pr-3 text-right font-medium">Boxes</th>
                <th className="py-1.5 text-right font-medium">Value</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-slate-700">
              {purchases.map((p, i) => {
                const unit = priceOf(p.kitId);
                return (
                  <tr key={`${p.kitId}-${p.occurredAt}-${i}`}>
                    <td className="py-2 pr-3 whitespace-nowrap text-slate-500">{new Date(p.occurredAt).toLocaleDateString("en-IN")}</td>
                    <td className="py-2 pr-3">{labelOf(p.kitId)}</td>
                    <td className="py-2 pr-3 text-right tabular-nums">{p.boxes}</td>
                    <td className="py-2 text-right tabular-nums">{unit == null ? "—" : money(unit * p.boxes)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="mt-4 text-xs font-medium uppercase tracking-wide text-amber-800">Pending for follow-up</p>
          {pendingLines.length === 0 ? (
            <p className="mt-1 text-sm text-slate-600" data-testid="cart-pending-kits">None. Every prescribed kit is purchased.</p>
          ) : (
            <table className="mt-1 w-full text-sm" data-testid="cart-pending-kits">
              <thead className="text-left text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="py-1.5 pr-3 font-medium">Kit</th>
                  <th className="py-1.5 pr-3 text-right font-medium">Boxes</th>
                  <th className="py-1.5 text-right font-medium">Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 text-slate-700">
                {pendingLines.map((l) => {
                  const unit = priceOf(l.kitId);
                  return (
                    <tr key={`pending-${l.kitId}`}>
                      <td className="py-2 pr-3">{labelOf(l.kitId)}</td>
                      <td className="py-2 pr-3 text-right tabular-nums font-semibold text-amber-700">{l.remainingBoxes}</td>
                      <td className="py-2 text-right tabular-nums">{unit == null ? "—" : money(unit * l.remainingBoxes)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </details>
      )}
    </section>
  );
}
