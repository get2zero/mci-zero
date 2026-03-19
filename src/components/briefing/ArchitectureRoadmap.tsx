export default function ArchitectureRoadmap() {
  return (
    <div style={{ fontSize: 15, lineHeight: 1.5, padding: "16px 0" }}>
      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" as const, color: "var(--slate-600)", marginBottom: 12 }}>
        PLATFORM ARCHITECTURE
      </div>
      <div style={{ fontFamily: "monospace", fontSize: 12, lineHeight: 1.5, whiteSpace: "pre", padding: "12px 16px", backgroundColor: "var(--slate-100)", border: "1px solid var(--slate-300)", marginBottom: 16 }}>
{`┌─────────────────────────────┐
│   Scenario Engine + Scoring │  ← shared core
│   (START protocol logic,    │
│    patient data, analytics) │
└──────────┬──────────────────┘
           │
    ┌──────┴──────┐
    │             │
┌───▼───┐   ┌────▼────┐
│Desktop│   │ VR/AR   │
│ UI    │   │ UI via  │
│(v0.1) │   │ OpenXR  │
│       │   │(Phase 2)│
└───────┘   └─────────┘`}
      </div>
      <ul style={{ margin: 0, paddingLeft: 20, fontSize: 14 }}>
        <li style={{ marginBottom: 4 }}>v0.1 proves: scenario logic, stepped assessment, competency analytics, after-action reporting, hardware-agnostic desktop access</li>
        <li style={{ marginBottom: 4 }}>Phase 2 adds: OpenXR VR front-end, 3D environment, multi-user scenarios, immersive patient interaction, instructor dashboard</li>
        <li style={{ marginBottom: 4 }}>Architecture is intentionally modular: same scoring engine powers both desktop and VR interfaces</li>
        <li style={{ marginBottom: 4 }}>Desktop mode ensures broadest evaluator access during Phase 1</li>
        <li>VR integration builds on validated scenario logic, not from scratch</li>
      </ul>
    </div>
  );
}
