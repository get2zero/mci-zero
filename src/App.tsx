import { useReducer, useEffect, useMemo, useRef } from "react";
import { reducer, initialState } from "./state/reducer";
import { validatePatients } from "./logic/startProtocol";
import { buildAfterActionReport } from "./logic/report";
import { PATIENTS } from "./data/patients";
import PersistentHeader from "./components/PersistentHeader";
import BriefingScreen from "./components/briefing/BriefingScreen";
import ActiveScreen from "./components/active/ActiveScreen";
import ReportScreen from "./components/report/ReportScreen";
import { Analytics } from "@vercel/analytics/react";

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const validationErrors = useRef<string[]>([]);

  // Dev-mode patient data validation
  useEffect(() => {
    if (import.meta.env.DEV) {
      const errors = validatePatients(PATIENTS);
      validationErrors.current = errors;
      if (errors.length > 0) {
        console.error("PATIENT DATA VALIDATION FAILED:", errors);
      }
    }
  }, []);

  // Timer tick
  useEffect(() => {
    if (state.phase !== "active") return;
    const interval = setInterval(() => {
      dispatch({ type: "TICK" });
    }, 1000);
    return () => clearInterval(interval);
  }, [state.phase]);

  // Build report when needed
  const report = useMemo(() => {
    if (state.phase === "report") {
      return buildAfterActionReport(state);
    }
    return null;
  }, [state.phase, state]);

  const handleNewSession = () => {
    window.location.reload();
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <PersistentHeader />

      {/* Dev-mode validation banner */}
      {import.meta.env.DEV && validationErrors.current.length > 0 && (
        <div
          style={{
            backgroundColor: "#DC2626",
            color: "#FFFFFF",
            padding: "8px 24px",
            fontSize: 13,
            fontWeight: 700,
          }}
        >
          VALIDATION ERROR: {validationErrors.current.join("; ")}
        </div>
      )}

      {state.phase === "briefing" && (
        <BriefingScreen timerMinutes={state.timerMinutes} dispatch={dispatch} />
      )}

      {state.phase === "active" && (
        <ActiveScreen state={state} dispatch={dispatch} />
      )}

      {state.phase === "report" && report && (
        <ReportScreen report={report} onNewSession={handleNewSession} />
      )}
      <Analytics />
    </div>
  );
}
