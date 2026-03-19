import type { AfterActionReport } from "../../state/types";

type Props = { report: AfterActionReport };

export default function SummaryMetrics({ report }: Props) {
  const metrics = [
    { value: `${report.correctCount}/${report.assessedCount}`, sub: "Correct", detail: `${report.accuracyPct}%` },
    { value: `${report.avgTimePerPatientSeconds}s`, sub: "Avg Time", detail: "/patient" },
    { value: String(report.criticalErrorCount), sub: "Critical", detail: "Errors" },
    { value: String(report.unassessedCount), sub: "Not", detail: "Assessed" },
  ];

  return (
    <div style={{ marginBottom: 32 }}>
      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" as const, color: "var(--slate-600)", marginBottom: 12 }}>
        SUMMARY
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
        {metrics.map((m, i) => (
          <div key={i} style={{ border: "1px solid var(--slate-300)", padding: "16px 12px", textAlign: "center" }}>
            <div style={{ fontSize: 36, fontWeight: 700, fontVariantNumeric: "tabular-nums", lineHeight: 1 }}>
              {m.value}
            </div>
            <div style={{ fontSize: 13, color: "var(--slate-600)", marginTop: 4 }}>{m.sub}</div>
            <div style={{ fontSize: 12, color: "var(--slate-600)" }}>{m.detail}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
