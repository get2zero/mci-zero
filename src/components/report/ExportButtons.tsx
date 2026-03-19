import type { AfterActionReport } from "../../state/types";
import { downloadJSON, triggerPrint } from "../../logic/export";

type Props = {
  report: AfterActionReport;
  onNewSession: () => void;
};

export default function ExportButtons({ report, onNewSession }: Props) {
  return (
    <div className="export-buttons" style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 32, marginBottom: 32 }}>
      <button onClick={triggerPrint} style={btnStyle}>
        Save as PDF
      </button>
      <button onClick={() => downloadJSON(report)} style={btnStyle}>
        Download JSON
      </button>
      <button
        onClick={onNewSession}
        style={{
          ...btnStyle,
          backgroundColor: "#FFFFFF",
          color: "var(--navy-800)",
          border: "2px solid var(--navy-800)",
        }}
      >
        Start New Session
      </button>
    </div>
  );
}

const btnStyle: React.CSSProperties = {
  padding: "12px 24px",
  backgroundColor: "var(--navy-800)",
  color: "#FFFFFF",
  border: "none",
  fontSize: 14,
  fontWeight: 600,
  cursor: "pointer",
  borderRadius: 4,
  fontFamily: "inherit",
};
