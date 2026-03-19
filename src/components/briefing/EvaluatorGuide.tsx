export default function EvaluatorGuide() {
  return (
    <div style={{ fontSize: 15, lineHeight: 1.5, padding: "16px 0" }}>
      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" as const, color: "var(--slate-600)", marginBottom: 12 }}>
        FOR EVALUATORS
      </div>
      <p style={{ margin: "0 0 12px" }}>
        This is a Phase-1 prototype of an MCI triage competency assessment tool designed for EMS education programs.
      </p>
      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" as const, color: "var(--slate-600)", marginBottom: 8 }}>
        HOW TO EVALUATE (15 minutes):
      </div>
      <ol style={{ margin: "0 0 12px", paddingLeft: 20 }}>
        <li>Click "Begin Assessment" and complete one session (~10 min)</li>
        <li>Review your after-action report</li>
        <li>Download the PDF report</li>
      </ol>
      <p style={{ margin: 0, fontSize: 13, color: "var(--slate-600)" }}>
        Feedback or interest in using this tool? Contact: mci-zero@example.com
      </p>
    </div>
  );
}
