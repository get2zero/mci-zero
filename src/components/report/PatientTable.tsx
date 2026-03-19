import type { AfterActionReport, Tag } from "../../state/types";

type Props = { report: AfterActionReport };

function tagClass(tag: Tag | null): string {
  if (!tag) return "";
  return `tag-${tag.toLowerCase()}`;
}

function tagStyle(tag: Tag | null): React.CSSProperties {
  if (!tag) return {};
  const colors: Record<Tag, string> = {
    RED: "var(--triage-red)",
    YELLOW: "var(--triage-yellow)",
    GREEN: "var(--triage-green)",
    BLACK: "var(--triage-black)",
  };
  return { color: colors[tag], fontWeight: 700 };
}

export default function PatientTable({ report }: Props) {
  return (
    <div style={{ marginBottom: 32 }}>
      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" as const, color: "var(--slate-600)", marginBottom: 12 }}>
        PATIENT ASSESSMENT DETAILS
      </div>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr>
              {["#", "Zone", "Key Finding", "Your Tag", "Correct", "", "Time", "Order", "Error"].map((h, i) => (
                <th
                  key={i}
                  style={{
                    padding: "6px 8px",
                    textAlign: "left",
                    fontSize: 11,
                    fontWeight: 700,
                    textTransform: "uppercase" as const,
                    borderBottom: "2px solid var(--slate-300)",
                    backgroundColor: "var(--slate-100)",
                    whiteSpace: "nowrap",
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {report.rows.map((row) => (
              <tr key={row.patientId} style={{ borderBottom: "1px solid var(--slate-300)" }}>
                <td style={cellStyle}>{row.patientId}</td>
                <td style={cellStyle}>{row.zone.charAt(0) + row.zone.slice(1).toLowerCase()}</td>
                <td style={cellStyle}>{row.keyFinding}</td>
                <td style={cellStyle}>
                  <span className={tagClass(row.userTag)} style={tagStyle(row.userTag)}>
                    {row.userTag ?? "—"}
                  </span>
                </td>
                <td style={cellStyle}>
                  <span className={tagClass(row.correctTag)} style={tagStyle(row.correctTag)}>
                    {row.correctTag}
                  </span>
                </td>
                <td style={cellStyle}>
                  {row.errorType === "NOT_ASSESSED" ? (
                    <span style={{ color: "var(--slate-600)" }}>—</span>
                  ) : row.isCorrect ? (
                    <span className="correct" style={{ color: "var(--correct)", fontWeight: 700 }}>&#10003;</span>
                  ) : (
                    <span className="incorrect" style={{ color: "var(--incorrect)", fontWeight: 700 }}>&#10007;</span>
                  )}
                </td>
                <td style={{ ...cellStyle, fontVariantNumeric: "tabular-nums" }}>
                  {row.timeSpentSeconds !== null ? `${row.timeSpentSeconds}s` : "—"}
                </td>
                <td style={{ ...cellStyle, fontVariantNumeric: "tabular-nums" }}>
                  {row.assessmentOrder ?? "—"}
                </td>
                <td style={{ ...cellStyle, fontSize: 12 }}>
                  {row.errorType !== "NONE" && row.errorType !== "NOT_ASSESSED" ? row.errorType : row.errorType === "NOT_ASSESSED" ? "NOT ASSESSED" : ""}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const cellStyle: React.CSSProperties = {
  padding: "6px 8px",
  fontVariantNumeric: "tabular-nums",
};
