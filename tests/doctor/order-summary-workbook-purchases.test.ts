import { createRequire } from "node:module";
import { describe, expect, it } from "vitest";
// exceljs is a patient-portal dependency only; load it from there.
const ExcelJS = createRequire(require.resolve("../../apps/patient-portal/package.json"))("exceljs");
import { buildSummaryWorkbook } from "@/lib/doctor/orderSummary/workbook";
import type { SummaryRow } from "@/lib/doctor/orderSummary/query";
import { computeOrderDelta } from "@/lib/doctor/orderSummary/delta";

// The Excel export carries the same Purchased / Pending figures as the screen,
// including the pending kits by name with their boxes.
const final = [
  { kitId: "FPHL", displayName: "FPHL Pro", quantity: 1, unitPriceInr: 6500 },
  { kitId: "TE_GOLD", displayName: "TE Gold", quantity: 1, unitPriceInr: 3116 },
];
const row: SummaryRow = {
  intentId: "int_1",
  createdAt: new Date("2026-11-25T09:30:00.000Z"),
  status: "READY_FOR_FULFILMENT",
  clinicId: "clinic_1",
  clinicName: "Tressez",
  doctorName: "Dr QA",
  assessmentId: "asmt_1",
  patientName: "Test Patient",
  age: 30,
  gender: "Female",
  goals: [],
  symptoms: [],
  systemRecommended: final,
  finalKits: final,
  finalKitCount: 2,
  delta: computeOrderDelta(final.map((l) => ({ kitId: l.kitId })), final.map((l) => ({ kitId: l.kitId }))),
  totalInr: 9616,
  dataQualityFlags: [],
  purchase: { purchasedBoxes: 1, pendingBoxes: 3, purchasedValueInr: 6500, pendingKits: [{ kitId: "FPHL", boxes: 1 }, { kitId: "TE_GOLD", boxes: 2 }] },
};

describe("summary workbook purchase columns", () => {
  it("writes Purchased, Purchased Value, Pending and Pending Kits after Total", async () => {
    const buf = await buildSummaryWorkbook([row], {
      clinicLabel: "Tressez", actorName: "Dr QA", actorRole: "DOCTOR", generatedAt: new Date("2026-11-26T00:00:00Z"),
      filters: {} as never,
      metrics: { patientOrders: 1, finalKits: 2, orderValueInr: 9616, doctorModified: 0, doctorModifiedPct: 0, deltaDeterminable: 1, excludedFromValue: 0 } as never,
    });
    const wb = new ExcelJS.Workbook();
    await wb.xlsx.load(buf as never);
    const ws = wb.getWorksheet("Patient Order Summary")!;
    const headers = (ws.getRow(5).values as unknown[]).slice(1);
    expect(headers.slice(11, 18)).toEqual(["Total", "Purchased", "Purchased Value", "Pending", "Pending Kits", "Status", "Assessment Ref"]);
    const data = (ws.getRow(6).values as unknown[]).slice(1);
    expect(data.slice(12, 16)).toEqual([1, 6500, 3, "FPHL Pro ×1; TE Gold ×2"]);
    expect(data[17]).toBe("asmt_1");
  });
});
