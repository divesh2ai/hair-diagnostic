"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

// Shared purchase-ledger model, data loading and record form.
//
// Extracted from KitPurchaseTracker so the merged "Clinical Order & Purchases"
// surface and the standalone tracker read the same server-derived purchase
// state and record events the same way. Nothing here mutates the approved plan:
// recording a purchase is a separate, dated fact resolved by (intentId, kitId).
// Governed catalog prices are resolved SERVER-SIDE and never sent from the
// browser.

export type LineStatus =
  | "RECOMMENDED"
  | "PARTIALLY_PURCHASED"
  | "PURCHASED"
  | "DEFERRED"
  | "DECLINED"
  | "SUBSTITUTED"
  | "DISCONTINUED";

export type EventType =
  | "EXTERNALLY_OBTAINED"
  | "CONTINUED"
  | "PURCHASE_REPORTED_BY_PATIENT"
  | "PURCHASE_CONFIRMED_BY_CLINIC"
  | "PAYMENT_RECORDED"
  | "DISPENSED"
  | "TREATMENT_STARTED"
  | "DEFERRED"
  | "DECLINED"
  | "SUBSTITUTED"
  | "DISCONTINUED"
  | "REFUNDED"
  | "RETURNED";

export interface PurchaseEvent {
  id: string;
  eventType: EventType;
  boxes: number | null;
  saleValueMinor: number | null;
  occurredAt: string;
  note: string | null;
  transactionId?: string | null;
}

export interface Derived {
  externallyObtainedBoxes: number;
  recommendedBoxes: number;
  purchasedBoxes: number;
  dispensedBoxes: number;
  patientReportedBoxes: number;
  remainingBoxes: number;
  treatmentStarted: boolean;
  treatmentStartedAt: string | null;
  status: LineStatus;
}

export interface LineView {
  kitId: string;
  lineId: string | null;
  kitLabel: string;
  recommendedBoxes: number;
  lineStatus: LineStatus;
  controlReason: string | null;
  catalogUnitMinor: number | null;
  events: PurchaseEvent[];
  derived: Derived;
}

export interface Summary {
  recommendedKits: number;
  purchasedKits: number;
  fullyPurchasedKits: number;
  deferredKits: number;
  declinedKits: number;
  remainingKits: number;
  recommendedBoxes: number;
  purchasedBoxes: number;
  remainingBoxes: number;
}

export const STATUS_LABEL: Record<LineStatus, string> = {
  RECOMMENDED: "Recommended",
  PARTIALLY_PURCHASED: "Partly purchased",
  PURCHASED: "Purchased",
  DEFERRED: "Deferred",
  DECLINED: "Declined",
  SUBSTITUTED: "Substituted",
  DISCONTINUED: "Discontinued",
};

export function statusTone(s: LineStatus): string {
  switch (s) {
    case "PURCHASED":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "PARTIALLY_PURCHASED":
      return "bg-sky-50 text-sky-700 border-sky-200";
    case "DEFERRED":
      return "bg-amber-50 text-amber-800 border-amber-200";
    case "DECLINED":
    case "DISCONTINUED":
      return "bg-rose-50 text-rose-700 border-rose-200";
    case "SUBSTITUTED":
      return "bg-violet-50 text-violet-700 border-violet-200";
    default:
      return "bg-stone-50 text-stone-600 border-stone-200";
  }
}

export const fmtDate = (iso: string) => new Date(iso).toLocaleDateString();
export const fmtINR = (minor: number | null) =>
  minor == null ? "—" : `₹${(minor / 100).toLocaleString("en-IN")}`;

export const EVENT_LABEL: Record<EventType, string> = {
  EXTERNALLY_OBTAINED: "Obtained externally (no clinic charge)",
  CONTINUED: "Recommendation continued",
  PURCHASE_REPORTED_BY_PATIENT: "Patient reported purchase",
  PURCHASE_CONFIRMED_BY_CLINIC: "Clinic confirmed purchase",
  PAYMENT_RECORDED: "Payment recorded",
  DISPENSED: "Dispensed",
  TREATMENT_STARTED: "Treatment started",
  DEFERRED: "Deferred",
  DECLINED: "Declined",
  SUBSTITUTED: "Substituted",
  DISCONTINUED: "Discontinued",
  REFUNDED: "Refunded",
  RETURNED: "Returned",
};

export interface RecordEventBody {
  eventType: string;
  boxes?: number;
  occurredAt: string;
  reason?: string;
  substituteKitId?: string;
}

export interface PurchaseLedgerState {
  /** The order intent this ledger belongs to, or null when there is no order. */
  intentId: string | null;
  summary: Summary | null;
  lines: LineView[];
  /** kitId → line, for joining the ledger onto the approved plan rows. */
  byKitId: Map<string, LineView>;
  loading: boolean;
  unavailable: boolean;
  busy: boolean;
  error: string | null;
  reload: () => Promise<void>;
  postEvent: (kitId: string, body: RecordEventBody) => Promise<void>;
}

/**
 * Load and record the purchase ledger for an order intent.
 *
 * When `intentId` is null (no order yet — the consultation is not approved)
 * the hook stays idle: no fetch, empty state. This lets the merged surface call
 * it unconditionally and simply render no purchase controls until an order
 * exists.
 */
export function usePurchaseLedger(intentId: string | null | undefined): PurchaseLedgerState {
  const pendingEvent = useRef<{ signature: string; id: string } | null>(null);
  const inFlight = useRef(false);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [lines, setLines] = useState<LineView[]>([]);
  const [loading, setLoading] = useState(!!intentId);
  const [unavailable, setUnavailable] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    if (!intentId) {
      setLines([]);
      setSummary(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`/api/doctor/orders/${intentId}/purchase`);
      if (res.status === 503) {
        setUnavailable(true);
        return;
      }
      if (!res.ok) throw new Error("Could not load kit history. Refresh to retry.");
      setUnavailable(false);
      const data = (await res.json()) as { summary: Summary; lines: LineView[] };
      setSummary(data.summary);
      setLines(data.lines);
    } catch {
      setError("Could not load kit history. Refresh to retry.");
    } finally {
      setLoading(false);
    }
  }, [intentId]);

  useEffect(() => {
    void reload();
  }, [reload]);

  const postEvent = useCallback(
    async (kitId: string, body: RecordEventBody) => {
      if (!intentId || inFlight.current) return;
      inFlight.current = true;
      setBusy(true);
      setError(null);
      try {
        const signature = JSON.stringify({ kitId, ...body });
        if (pendingEvent.current?.signature !== signature)
          pendingEvent.current = { signature, id: crypto.randomUUID() };
        const clientEventId = pendingEvent.current.id;
        const res = await fetch(`/api/doctor/orders/${intentId}/purchase`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ kitId, clientEventId, ...body }),
        });
        if (res.status === 403) {
          setError("Recording a sale amount is disabled for this release.");
          return;
        }
        if (res.status === 409) {
          setError("That action was already recorded.");
          return;
        }
        if (!res.ok) {
          const j = (await res.json().catch(() => ({}))) as { error?: string };
          setError(j.error ?? "Could not record.");
          return;
        }
        pendingEvent.current = null;
        await reload();
      } catch {
        setError("Connection lost. Retry to safely record the same action.");
      } finally {
        inFlight.current = false;
        setBusy(false);
      }
    },
    [intentId, reload],
  );

  const byKitId = useMemo(() => {
    const m = new Map<string, LineView>();
    for (const l of lines) m.set(l.kitId, l);
    return m;
  }, [lines]);

  return {
    intentId: intentId ?? null,
    summary,
    lines,
    byKitId,
    loading,
    unavailable,
    busy,
    error,
    reload,
    postEvent,
  };
}
