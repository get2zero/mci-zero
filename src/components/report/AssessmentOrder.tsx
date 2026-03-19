import type { AfterActionReport } from "../../state/types";

type Props = { report: AfterActionReport };

export default function AssessmentOrder({ report }: Props) {
  const assessed = report.rows
    .filter((r) => r.assessmentOrder !== null)
    .sort((a, b) => (a.assessmentOrder ?? 0) - (b.assessmentOrder ?? 0));

  if (assessed.length === 0) return null;

  const first3 = assessed.slice(0, 3);
  const last2 = assessed.length > 3 ? assessed.slice(-2) : [];

  return (
    <div style={{ marginBottom: 32 }}>
      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" as const, color: "var(--slate-600)", marginBottom: 12 }}>
        ASSESSMENT ORDER
      </div>
      <div style={{ border: "1px solid var(--slate-300)", padding: "12px 16px", fontSize: 14, lineHeight: 1.6 }}>
        <div>
          <strong>First assessed:</strong>{" "}
          {first3.map((r) => `#${r.patientId} (${r.zone.charAt(0) + r.zone.slice(1).toLowerCase()})`).join(", ")}
        </div>
        {last2.length > 0 && (
          <div>
            <strong>Last assessed:</strong>{" "}
            {last2.map((r) => `#${r.patientId} (${r.zone.charAt(0) + r.zone.slice(1).toLowerCase()})`).join(", ")}
          </div>
        )}
      </div>
    </div>
  );
}
