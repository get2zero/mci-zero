import { useState } from "react";
import type { Action } from "../../state/reducer";
import { MODULE_TITLE, SCENARIO } from "../../constants";
import ProtocolReference from "./ProtocolReference";
import EvaluatorGuide from "./EvaluatorGuide";
import ArchitectureRoadmap from "./ArchitectureRoadmap";

type Props = {
  timerMinutes: 10 | 15 | 20;
  dispatch: React.Dispatch<Action>;
};

function Collapsible({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderTop: "1px solid var(--slate-300)" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          width: "100%",
          padding: "12px 0",
          background: "none",
          border: "none",
          cursor: "pointer",
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: "0.08em",
          textTransform: "uppercase" as const,
          color: "var(--slate-600)",
          fontFamily: "inherit",
        }}
      >
        <span style={{ fontSize: 12 }}>{open ? "▾" : "▸"}</span>
        {title}
      </button>
      {open && <div style={{ paddingBottom: 16 }}>{children}</div>}
    </div>
  );
}

export default function BriefingScreen({ timerMinutes, dispatch }: Props) {
  const timerOptions: Array<10 | 15 | 20> = [10, 15, 20];

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: "48px 24px" }}>
      <h1 style={{ fontSize: 24, fontWeight: 700, margin: "0 0 4px", textTransform: "uppercase" as const }}>
        {SCENARIO}
      </h1>
      <div style={{ fontSize: 15, color: "var(--slate-600)", marginBottom: 32 }}>
        {MODULE_TITLE}
      </div>

      <p style={{ fontSize: 15, lineHeight: 1.5, margin: "0 0 24px" }}>
        A three-story residential building has partially collapsed following a structural fire. You are the first
        triage officer on scene. The incident commander has declared the scene safe. Assess and tag all 15 victims
        using the START triage protocol.
      </p>

      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" as const, color: "var(--slate-600)", marginBottom: 8 }}>
        INSTRUCTIONS
      </div>
      <p style={{ fontSize: 15, lineHeight: 1.5, margin: "0 0 32px" }}>
        Click each victim on the scene map. Review their clinical data through the START protocol steps.
        Select a triage tag (RED / YELLOW / GREEN / BLACK) for each patient. An after-action report with
        per-patient scoring will be generated at the end of your session.
      </p>

      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" as const, color: "var(--slate-600)", marginBottom: 8 }}>
        TIME LIMIT
      </div>
      <div style={{ display: "flex", gap: 8, marginBottom: 32 }}>
        {timerOptions.map((m) => (
          <button
            key={m}
            onClick={() => dispatch({ type: "SET_TIMER", minutes: m })}
            style={{
              padding: "8px 20px",
              border: timerMinutes === m ? "2px solid var(--navy-800)" : "1px solid var(--slate-300)",
              background: timerMinutes === m ? "var(--navy-800)" : "#FFFFFF",
              color: timerMinutes === m ? "#FFFFFF" : "var(--slate-900)",
              fontWeight: timerMinutes === m ? 700 : 400,
              fontSize: 15,
              borderRadius: 4,
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            {m} min
          </button>
        ))}
      </div>

      <Collapsible title="START Protocol Reference">
        <ProtocolReference />
      </Collapsible>

      <Collapsible title="For Evaluators: How to Review in 15 Minutes">
        <EvaluatorGuide />
      </Collapsible>

      <Collapsible title="Architecture & Roadmap">
        <ArchitectureRoadmap />
      </Collapsible>

      <div style={{ marginTop: 32 }}>
        <button
          onClick={() => dispatch({ type: "START_SESSION" })}
          style={{
            width: "100%",
            padding: "16px 32px",
            backgroundColor: "var(--navy-800)",
            color: "#FFFFFF",
            border: "none",
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: "0.05em",
            textTransform: "uppercase" as const,
            cursor: "pointer",
            borderRadius: 4,
            fontFamily: "inherit",
          }}
        >
          Begin Assessment &rsaquo;
        </button>
      </div>

      <p style={{ fontSize: 13, color: "var(--slate-600)", textAlign: "center", marginTop: 24, fontStyle: "italic" }}>
        For training and assessment purposes only. Not for clinical or operational use.
      </p>
    </div>
  );
}
