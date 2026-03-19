import type { Action } from "../../state/reducer";

type Props = {
  timerRemainingSeconds: number;
  assessedCount: number;
  totalPatients: number;
  dispatch: React.Dispatch<Action>;
};

export default function HUD({ timerRemainingSeconds, assessedCount, totalPatients, dispatch }: Props) {
  const minutes = Math.floor(timerRemainingSeconds / 60);
  const seconds = timerRemainingSeconds % 60;
  const timeStr = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  const pct = Math.round((assessedCount / totalPatients) * 100);
  const isLow = timerRemainingSeconds <= 120;
  const isFlashing = timerRemainingSeconds <= 30;

  return (
    <div
      className="hud"
      style={{
        backgroundColor: "var(--navy-800)",
        color: "#FFFFFF",
        height: 48,
        display: "flex",
        alignItems: "center",
        padding: "0 24px",
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div
          style={{
            fontFamily: "monospace",
            fontSize: 18,
            fontWeight: 700,
            fontVariantNumeric: "tabular-nums",
            color: isLow ? "var(--triage-red)" : "#FFFFFF",
            animation: isFlashing ? "flash 0.5s ease-in-out infinite alternate" : undefined,
          }}
        >
          {timeStr}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1, justifyContent: "center" }}>
          <span style={{ fontSize: 13, fontWeight: 600 }}>ASSESSED: {assessedCount} / {totalPatients}</span>
          <div style={{ width: 200, height: 6, backgroundColor: "rgba(255,255,255,0.2)", borderRadius: 3 }}>
            <div
              style={{
                width: `${pct}%`,
                height: "100%",
                backgroundColor: "#FFFFFF",
                borderRadius: 3,
                transition: "width 0.3s ease",
              }}
            />
          </div>
          <span style={{ fontSize: 11, opacity: 0.7 }}>{pct}%</span>
        </div>

        <button
          onClick={() => {
            if (window.confirm("End session early? Unassessed patients will be marked NOT_ASSESSED.")) {
              dispatch({ type: "END_SESSION", reason: "EARLY" });
            }
          }}
          style={{
            background: "none",
            border: "none",
            color: "#FFFFFF",
            fontSize: 13,
            textDecoration: "underline",
            cursor: "pointer",
            opacity: 0.8,
            fontFamily: "inherit",
          }}
        >
          End Session Early
        </button>
      </div>

      <style>{`
        @keyframes flash {
          from { opacity: 1; }
          to { opacity: 0.3; }
        }
      `}</style>
    </div>
  );
}
