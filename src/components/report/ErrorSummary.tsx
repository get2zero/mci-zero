import type { AfterActionReport, ErrorType } from "../../state/types";

type Props = { report: AfterActionReport };

const DISPLAY_TYPES: ErrorType[] = [
  "OVER_TRIAGE",
  "UNDER_TRIAGE",
  "MISSED_HIGH_RESP_RATE",
  "MISSED_PERFUSION_FAIL",
  "MISSED_MENTAL_STATUS_FAIL",
  "PREMATURE_BLACK_TAG",
  "WALKING_MISCLASSIFIED",
  "NOT_ASSESSED",
];

export default function ErrorSummary({ report }: Props) {
  const entries = DISPLAY_TYPES
    .filter((et) => report.errorCounts[et] > 0);

  if (entries.length === 0) return null;

  return (
    <div style={{ marginBottom: 32 }}>
      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" as const, color: "var(--slate-600)", marginBottom: 12 }}>
        ERROR TAXONOMY
      </div>
      <div style={{ border: "1px solid var(--slate-300)", padding: "12px 16px" }}>
        {entries.map((et) => (
          <div key={et} style={{ fontSize: 13, padding: "4px 0", display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontFamily: "monospace" }}>{et}</span>
            <span style={{ fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>{report.errorCounts[et]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
