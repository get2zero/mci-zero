import { APP_TITLE, SCENARIO, VERSION, RELEASE_DATE } from "../constants";

export default function PersistentHeader() {
  return (
    <header
      className="persistent-header"
      style={{
        backgroundColor: "var(--navy-900)",
        color: "#FFFFFF",
        padding: "8px 24px",
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase" as const }}>
            {APP_TITLE}
          </div>
          <div style={{ fontSize: 11, opacity: 0.8 }}>
            Scenario: {SCENARIO}
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 13, fontWeight: 600 }}>{VERSION}</div>
          <div style={{ fontSize: 11, opacity: 0.8 }}>Release: {RELEASE_DATE}</div>
        </div>
      </div>
    </header>
  );
}
