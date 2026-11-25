"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Loader2, Minus, Plus } from "lucide-react";

// THE cart purchase surface — the single place final purchase quantities are
// chosen (patient or clinic, same component). For every doctor-approved kit it
// shows: prescribed · purchased earlier · awaiting clinic collection ·
// "buying now" (a 0..available stepper) · remaining for follow-up.
//
// Saving persists every prescribed kit server-side (so unpurchased quantities
// stay pending against the patient) and, when anything is selected, one
// selection awaiting clinic collection. Saving is NOT payment: payment is only
// recorded when the clinic confirms collection with a receipt reference.
// The doctor-approved prescription is never edited from here.

export interface CartKit { kitId: string; label: string; unitMinor: number | null }
interface LineState {
  kitId: string; prescribedBoxes: number; purchasedBoxes: number;
  awaitingCollectionBoxes: number; externallyObtainedBoxes: number;
  remainingBoxes: number; open: boolean;
}
interface Transaction {
  id: string; status: "PENDING" | "PAID" | "REFUNDED" | "CANCELLED"; amountMinor: number;
  selection: { kitId: string; boxes: number }[]; createdAt: string; reference: string | null;
}

const money = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n / 100);

const MESSAGES: Record<string, string> = {
  PURCHASING_DISABLED: "Purchasing is switched off in this environment. Your clinic can help with next steps.",
  purchase_not_provisioned: "Purchase tracking is not enabled in this environment yet.",
  quantity_exceeds_outstanding: "The available quantity changed. Refresh and choose again.",
  pending_checkout_exists: "A saved selection is already waiting for clinic collection. The clinic must confirm or cancel it first.",
  reference_already_used: "That receipt reference is already recorded. Check the receipt before retrying.",
  legacy_payment_requires_reconciliation: "An earlier whole-plan payment needs clinic reconciliation first.",
  plan_requires_review: "The plan has changed. The doctor must review and approve it before purchasing.",
  kit_requires_review: "A kit was stopped or substituted. Ask the doctor to review it.",
  price_changed_restart_checkout: "The approved price changed. Cancel this selection and save a new one.",
  idempotency_conflict: "This save conflicts with an earlier one. Refresh and try again.",
};

const STATUS_COPY: Record<Transaction["status"], string> = {
  PENDING: "Awaiting clinic collection — payment not yet recorded",
  PAID: "Collected — payment confirmed by clinic",
  CANCELLED: "Selection cancelled by clinic",
  REFUNDED: "Refund recorded by clinic",
};

export function CartPurchasePanel({
  endpoint, kits, clinic = false, onChanged,
}: { endpoint: string; kits: CartKit[]; clinic?: boolean; onChanged?: () => void }) {
  const [lines, setLines] = useState<LineState[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [buyNow, setBuyNow] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [reference, setReference] = useState("");
  const [reason, setReason] = useState("");
  const key = useRef<string | null>(null);
  const inFlight = useRef(false);

  const apply = useCallback((data: { lines?: LineState[]; transactions?: Transaction[] }) => {
    if (data.lines) {
      setLines(data.lines);
      // Default "buying now" to everything still available — the patient
      // lowers it for a partial purchase, or sets 0 to buy nothing now.
      setBuyNow(Object.fromEntries(data.lines.map((l) => [l.kitId, l.remainingBoxes])));
    }
    if (data.transactions) setTransactions(data.transactions);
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

  const pending = transactions.find((t) => t.status === "PENDING") ?? null;
  const priceOf = (kitId: string) => kits.find((k) => k.kitId === kitId)?.unitMinor ?? null;
  const labelOf = (kitId: string) => kits.find((k) => k.kitId === kitId)?.label ?? kitId;
  const total = lines.reduce((sum, l) => sum + (buyNow[l.kitId] ?? 0) * (priceOf(l.kitId) ?? 0), 0);
  const unpricedSelected = lines.some((l) => (buyNow[l.kitId] ?? 0) > 0 && priceOf(l.kitId) == null);
  const selectedBoxes = lines.reduce((s, l) => s + (buyNow[l.kitId] ?? 0), 0);
  const followUpBoxes = lines.reduce((s, l) => s + Math.max(0, l.remainingBoxes - (buyNow[l.kitId] ?? 0)), 0);
  const nothingLeft = lines.length > 0 && lines.every((l) => l.remainingBoxes === 0);

  async function send(method: "POST" | "PATCH", body: unknown, success: string) {
    if (inFlight.current) return;
    inFlight.current = true; setBusy(true); setError(null); setNotice(null);
    try {
      const res = await fetch(endpoint, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(MESSAGES[data.error] ?? "Could not save. Retry — the same save will not be duplicated.");
      key.current = null;
      try { sessionStorage.removeItem(`cart-save:${endpoint}`); } catch {}
      setReference(""); setReason("");
      apply(data);
      setNotice(success);
      onChanged?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Connection lost. Retry the same save.");
    } finally {
      inFlight.current = false; setBusy(false);
    }
  }

  function save() {
    const selection = lines.map((l) => ({ kitId: l.kitId, boxes: buyNow[l.kitId] ?? 0 }));
    const signature = JSON.stringify(selection);
    // Keep the idempotency key across a lost response or refresh so a retry
    // returns the original record instead of creating a second one.
    try {
      const saved = JSON.parse(sessionStorage.getItem(`cart-save:${endpoint}`) ?? "null");
      key.current = saved?.signature === signature ? saved.id : crypto.randomUUID();
      sessionStorage.setItem(`cart-save:${endpoint}`, JSON.stringify({ signature, id: key.current }));
    } catch { key.current ??= crypto.randomUUID(); }
    void send("POST", { selection, clientTransactionId: key.current },
      selectedBoxes === 0
        ? "Saved. Nothing bought today — every prescribed kit is kept as pending for a later visit."
        : `Selection saved. ${followUpBoxes > 0 ? `${followUpBoxes} box${followUpBoxes === 1 ? "" : "es"} kept pending for follow-up. ` : ""}Pay at the clinic when you collect; payment is recorded only when the clinic confirms collection.`);
  }

  if (loading) return <p role="status" className="text-sm text-slate-600">Loading purchase record…</p>;

  return (
    <section aria-label="Purchase quantities" className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Choose what to buy today</h2>
        <p className="mt-1 text-sm text-slate-600">
          Your doctor&apos;s prescription stays unchanged. Anything you don&apos;t buy today is kept as
          pending for your next visit.
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white">
        <table className="w-full min-w-[34rem] text-sm">
          <thead className="bg-stone-50 text-left text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-3 py-2 font-medium">Kit</th>
              <th className="px-3 py-2 text-right font-medium">Prescribed</th>
              <th className="px-3 py-2 text-right font-medium">Bought earlier</th>
              <th className="px-3 py-2 text-center font-medium">Buying now</th>
              <th className="px-3 py-2 text-right font-medium">Remaining for follow-up</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {lines.map((l) => {
              const now = buyNow[l.kitId] ?? 0;
              const canEdit = !pending && l.open && l.remainingBoxes > 0 && !busy;
              const price = priceOf(l.kitId);
              return (
                <tr key={l.kitId} data-kit={l.kitId}>
                  <td className="px-3 py-3 align-top">
                    <p className="font-medium text-slate-900">{labelOf(l.kitId)}</p>
                    <p className="text-xs text-slate-500">
                      {price == null ? "Price to be confirmed by clinic" : `${money(price)} / box`}
                      {!l.open && " · stopped by doctor"}
                      {l.awaitingCollectionBoxes > 0 && ` · ${l.awaitingCollectionBoxes} awaiting collection`}
                    </p>
                  </td>
                  <td className="px-3 py-3 text-right tabular-nums" data-col="prescribed">{l.prescribedBoxes}</td>
                  <td className="px-3 py-3 text-right tabular-nums" data-col="purchased">{l.purchasedBoxes + l.externallyObtainedBoxes}</td>
                  <td className="px-3 py-3" data-col="buying-now">
                    <div className="flex items-center justify-center gap-1.5">
                      <button type="button" aria-label={`Buy one fewer ${labelOf(l.kitId)}`} disabled={!canEdit || now <= 0}
                        onClick={() => { key.current = null; setBuyNow((s) => ({ ...s, [l.kitId]: now - 1 })); }}
                        className="grid size-9 place-items-center rounded-md border border-stone-300 disabled:opacity-30">
                        <Minus className="size-4" aria-hidden />
                      </button>
                      <span className="w-8 text-center text-base font-semibold tabular-nums" aria-live="polite">{pending ? 0 : now}</span>
                      <button type="button" aria-label={`Buy one more ${labelOf(l.kitId)}`} disabled={!canEdit || now >= l.remainingBoxes}
                        onClick={() => { key.current = null; setBuyNow((s) => ({ ...s, [l.kitId]: now + 1 })); }}
                        className="grid size-9 place-items-center rounded-md border border-stone-300 disabled:opacity-30">
                        <Plus className="size-4" aria-hidden />
                      </button>
                    </div>
                  </td>
                  <td className="px-3 py-3 text-right tabular-nums" data-col="remaining">
                    {pending ? l.remainingBoxes : Math.max(0, l.remainingBoxes - now)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {!pending && !nothingLeft && (
        <div className="space-y-2 rounded-xl border border-stone-200 bg-stone-50 p-4">
          <div className="flex items-baseline justify-between">
            <span className="text-base text-slate-700">Total for today ({selectedBoxes} box{selectedBoxes === 1 ? "" : "es"})</span>
            <span className="font-serif text-2xl tabular-nums text-slate-900" data-testid="cart-total">
              {unpricedSelected ? "Clinic to confirm" : money(total)}
            </span>
          </div>
          <p className="text-xs text-slate-600">
            {followUpBoxes > 0
              ? `${followUpBoxes} box${followUpBoxes === 1 ? "" : "es"} will be kept pending for follow-up.`
              : "All prescribed boxes are covered."}{" "}
            Saving does not take payment. You pay at the clinic when you collect.
          </p>
          <button type="button" onClick={save} disabled={busy}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-base font-medium text-white disabled:opacity-40">
            {busy && <Loader2 className="size-4 animate-spin" aria-hidden />}
            {selectedBoxes === 0 ? "Save — buy nothing today" : "Save purchase selection"}
          </button>
        </div>
      )}
      {nothingLeft && !pending && (
        <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          Every prescribed kit has been collected or is no longer pending.
        </p>
      )}

      {pending && (
        <div className="space-y-3 rounded-xl border border-amber-200 bg-amber-50 p-4" data-testid="awaiting-collection">
          <p className="text-sm font-semibold text-amber-900">Selection saved · awaiting clinic collection</p>
          <p className="text-sm text-amber-900">
            {pending.selection.map((s) => `${labelOf(s.kitId)} × ${s.boxes}`).join(" · ")} — {money(pending.amountMinor)}.
            Payment has <strong>not</strong> been recorded yet; the clinic confirms it when the kits are collected.
          </p>
          {clinic && (
            <div className="space-y-2 border-t border-amber-200 pt-3">
              <p className="text-xs font-medium uppercase tracking-wide text-amber-900">Clinic collection</p>
              <div className="grid gap-2 sm:grid-cols-2">
                <label className="text-sm text-slate-700">Receipt / UPI reference
                  <input value={reference} maxLength={128} onChange={(e) => setReference(e.target.value)}
                    className="mt-1 min-h-11 w-full rounded-md border border-stone-300 bg-white px-3 text-base" />
                </label>
                <label className="text-sm text-slate-700">Reason (to cancel this selection)
                  <input value={reason} maxLength={2000} onChange={(e) => setReason(e.target.value)}
                    className="mt-1 min-h-11 w-full rounded-md border border-stone-300 bg-white px-3 text-base" />
                </label>
              </div>
              <div className="flex flex-wrap gap-2">
                <button type="button" disabled={busy || !reference.trim()}
                  onClick={() => void send("PATCH", { transactionId: pending.id, action: "PAID", reference: reference.trim() }, "Collection and payment confirmed.")}
                  className="min-h-11 rounded-md bg-slate-900 px-3 text-sm font-medium text-white disabled:opacity-40">
                  Confirm kits collected &amp; payment received
                </button>
                <button type="button" disabled={busy || !reason.trim()}
                  onClick={() => void send("PATCH", { transactionId: pending.id, action: "CANCELLED", reason: reason.trim() }, "Selection cancelled. The kits remain pending.")}
                  className="min-h-11 rounded-md border border-stone-300 bg-white px-3 text-sm disabled:opacity-40">
                  Cancel selection
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {notice && <p role="status" className="text-sm text-emerald-800">{notice}</p>}
      {error && <p role="alert" className="text-sm text-rose-700">{error}</p>}

      {transactions.length > 0 && (
        <details className="rounded-xl border border-stone-200 bg-white p-3">
          <summary className="cursor-pointer text-sm font-medium text-slate-800">Purchase history ({transactions.length})</summary>
          <ul className="mt-2 divide-y divide-stone-100">
            {transactions.map((t) => (
              <li key={t.id} className="py-2 text-sm text-slate-700">
                <p><strong>{STATUS_COPY[t.status]}</strong> · {money(t.amountMinor)} · {new Date(t.createdAt).toLocaleDateString()}</p>
                <p className="text-xs text-slate-500">
                  {t.selection.map((s) => `${labelOf(s.kitId)} × ${s.boxes}`).join(" · ")}
                  {t.reference ? ` · Receipt ${t.reference}` : ""}
                </p>
                {clinic && t.status === "PAID" && (
                  <button type="button" disabled={busy || !reason.trim()}
                    onClick={() => void send("PATCH", { transactionId: t.id, action: "REFUNDED", reason: reason.trim() }, "Refund recorded.")}
                    className="mt-1 min-h-9 rounded-md border px-2 text-xs disabled:opacity-40">
                    Record refund already issued at clinic (enter reason above)
                  </button>
                )}
              </li>
            ))}
          </ul>
        </details>
      )}
      {clinic && pending === null && transactions.some((t) => t.status === "PAID") && (
        <label className="block text-xs text-slate-600">Refund reason
          <input value={reason} maxLength={2000} onChange={(e) => setReason(e.target.value)}
            className="mt-1 min-h-9 w-full rounded-md border border-stone-300 px-2 text-sm" />
        </label>
      )}
    </section>
  );
}
