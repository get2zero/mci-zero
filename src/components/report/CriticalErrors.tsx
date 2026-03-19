import type { AfterActionReport } from "../../state/types";

type Props = { report: AfterActionReport };

export default function CriticalErrors({ report }: Props) {
  const criticals = report.rows.filter((r) => {
    if (r.errorType === "NONE" || r.errorType === "NOT_ASSESSED") return false;
    // RED patients under-triaged or premature black tag
    if (r.correctTag === "RED" && r.userTag !== "RED") return true;
    return false;
  });

  if (criticals.length === 0) return null;

  return (
    <div className="critical-errors" style={{ marginBottom: 32 }}>
      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" as const, color: "var(--triage-red)", marginBottom: 12 }}>
        CRITICAL ERRORS
      </div>
      <div style={{ border: "2px solid var(--triage-red)", padding: "16px" }}>
        {criticals.map((row) => (
          <div key={row.patientId} style={{ marginBottom: 12, fontSize: 14, lineHeight: 1.5 }}>
            <div style={{ fontWeight: 700 }}>
              &#9888; Patient #{row.patientId}: {row.errorType}
            </div>
            <div style={{ color: "var(--slate-600)", fontSize: 13 }}>
              {row.errorDetail}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
