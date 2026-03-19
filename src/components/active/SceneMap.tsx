import type { PatientProfile, VictimRun } from "../../state/types";
import type { Action } from "../../state/reducer";
import PatientMarker from "./PatientMarker";

type Props = {
  patients: PatientProfile[];
  assessed: Record<number, VictimRun>;
  dispatch: React.Dispatch<Action>;
};

export default function SceneMap({ patients, assessed, dispatch }: Props) {
  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "24px" }}>
      <svg viewBox="0 0 800 500" style={{ width: "100%", border: "1px solid var(--slate-300)" }}>
        {/* Diagonal hash pattern for collapsed zone */}
        <defs>
          <pattern id="hash" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#DC262640" strokeWidth="1" />
          </pattern>
        </defs>

        {/* Zone: Intact Corridor */}
        <rect x={40} y={40} width={320} height={300} fill="#E8F4E8" fillOpacity={0.3} stroke="#94A3B8" strokeWidth={1} />
        <text x={55} y={65} fontSize={11} fontWeight={700} letterSpacing="0.08em" fill="#475569" style={{ textTransform: "uppercase" }}>
          INTACT CORRIDOR
        </text>

        {/* Zone: Stairwell */}
        <rect x={290} y={120} width={70} height={180} fill="#FFFFFF" stroke="#94A3B8" strokeWidth={1} />
        <text x={298} y={145} fontSize={10} fontWeight={700} letterSpacing="0.08em" fill="#475569">
          STAIRS
        </text>

        {/* Zone: Collapsed Wing */}
        <rect x={360} y={40} width={400} height={300} fill="#FDE8E8" fillOpacity={0.3} stroke="#DC262640" strokeWidth={1} />
        <rect x={360} y={40} width={400} height={300} fill="url(#hash)" />
        <text x={375} y={65} fontSize={11} fontWeight={700} letterSpacing="0.08em" fill="#475569">
          COLLAPSED WING
        </text>

        {/* Zone: Exterior */}
        <rect x={40} y={360} width={720} height={120} fill="#F5F5F0" fillOpacity={0.2} stroke="#94A3B8" strokeWidth={1} />
        <text x={55} y={385} fontSize={11} fontWeight={700} letterSpacing="0.08em" fill="#475569">
          EXTERIOR
        </text>

        {/* Patient markers */}
        {patients.map((p) => (
          <PatientMarker
            key={p.id}
            id={p.id}
            x={p.x}
            y={p.y}
            assessed={!!assessed[p.id]}
            tag={assessed[p.id]?.userTag}
            onClick={() => dispatch({ type: "OPEN_PATIENT", patientId: p.id })}
          />
        ))}
      </svg>

      {/* Legend */}
      <div style={{ display: "flex", gap: 16, justifyContent: "center", marginTop: 12, fontSize: 12, color: "var(--slate-600)" }}>
        {([
          ["#94A3B8", "Unassessed"],
          ["#059669", "GREEN"],
          ["#D97706", "YELLOW"],
          ["#DC2626", "RED"],
          ["#1F2937", "BLACK"],
        ] as const).map(([color, label]) => (
          <div key={label} style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: color }} />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
