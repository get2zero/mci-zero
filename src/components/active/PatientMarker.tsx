import type { Tag } from "../../state/types";

type Props = {
  id: number;
  x: number;
  y: number;
  assessed: boolean;
  tag?: Tag;
  onClick: () => void;
};

const TAG_COLORS: Record<Tag, string> = {
  GREEN: "#059669",
  YELLOW: "#D97706",
  RED: "#DC2626",
  BLACK: "#1F2937",
};

const TAG_STROKE: Record<Tag, string> = {
  GREEN: "#047857",
  YELLOW: "#B45309",
  RED: "#B91C1C",
  BLACK: "#111827",
};

export default function PatientMarker({ id, x, y, assessed, tag, onClick }: Props) {
  const fill = assessed && tag ? TAG_COLORS[tag] : "#94A3B8";
  const stroke = assessed && tag ? TAG_STROKE[tag] : "#64748B";
  const textColor = assessed && tag === "YELLOW" ? "#1E293B" : "#FFFFFF";

  return (
    <g
      onClick={!assessed ? onClick : undefined}
      style={{ cursor: assessed ? "default" : "pointer" }}
    >
      <circle
        cx={x}
        cy={y}
        r={18}
        fill={fill}
        stroke={stroke}
        strokeWidth={2}
        opacity={assessed ? 0.85 : 1}
      >
        {!assessed && (
          <set attributeName="r" to="20" begin="mouseover" end="mouseout" />
        )}
      </circle>
      {!assessed && (
        <circle
          cx={x}
          cy={y}
          r={18}
          fill="transparent"
          stroke="transparent"
          strokeWidth={2}
          onMouseOver={(e) => {
            const circle = (e.target as SVGCircleElement).previousElementSibling as SVGCircleElement;
            if (circle) {
              circle.setAttribute("r", "20");
              circle.setAttribute("fill", "#64748B");
            }
          }}
          onMouseOut={(e) => {
            const circle = (e.target as SVGCircleElement).previousElementSibling as SVGCircleElement;
            if (circle) {
              circle.setAttribute("r", "18");
              circle.setAttribute("fill", "#94A3B8");
            }
          }}
        />
      )}
      <text
        x={x}
        y={y}
        textAnchor="middle"
        dominantBaseline="central"
        fill={textColor}
        fontSize={12}
        fontWeight={700}
        style={{ pointerEvents: "none" }}
      >
        {id}
      </text>
    </g>
  );
}
