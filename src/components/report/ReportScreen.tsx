import type { AfterActionReport } from "../../state/types";
import { APP_TITLE, SCENARIO, PROTOCOL, VERSION, RELEASE_DATE } from "../../constants";
import SummaryMetrics from "./SummaryMetrics";
import PatientTable from "./PatientTable";
import ErrorSummary from "./ErrorSummary";
import CriticalErrors from "./CriticalErrors";
import AssessmentOrder from "./AssessmentOrder";
import ExportButtons from "./ExportButtons";

type Props = {
  report: AfterActionReport;
  onNewSession: () => void;
};

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export default function ReportScreen({ report, onNewSession }: Props) {
  return (
    <>
      {/* Print-only header */}
      <div className="print-header" style={{ display: "none" }}>
        <h1>MCI TRIAGE ASSESSMENT — AFTER-ACTION REPORT</h1>
        <div className="meta">
          <div>{APP_TITLE} {VERSION}</div>
          <div>Scenario: {SCENARIO}</div>
          <div>Protocol: {PROTOCOL}</div>
          <div>Release: {RELEASE_DATE}</div>
          <div>Generated: {report.generatedAtLocal}</div>
          <div>Duration: {formatDuration(report.durationSeconds)} of {report.timerMinutes}:00</div>
        </div>
      </div>

      <div className="report-content" style={{ maxWidth: 900, margin: "0 auto", padding: "32px 24px" }}>
        {/* Screen header */}
        <div className="no-print" style={{ marginBottom: 32 }}>
          <h1 style={{ fontSize: 24, fontWeight: 700, margin: "0 0 4px", textTransform: "uppercase" as const }}>
            MCI Triage Assessment — After-Action Report
          </h1>
          <div style={{ fontSize: 13, color: "var(--slate-600)", marginBottom: 4 }}>
            {APP_TITLE} {VERSION}
          </div>
        </div>

        {/* Report metadata */}
        <div style={{ border: "1px solid var(--slate-300)", padding: "16px", marginBottom: 32, fontSize: 14, lineHeight: 1.6 }}>
          <div><strong>Scenario:</strong> {SCENARIO}</div>
          <div><strong>Protocol:</strong> {PROTOCOL}</div>
          <div><strong>Date:</strong> {report.generatedAtLocal}</div>
          <div><strong>Duration:</strong> {formatDuration(report.durationSeconds)} of {report.timerMinutes}:00</div>
          <div><strong>Release:</strong> {RELEASE_DATE}</div>
        </div>

        <SummaryMetrics report={report} />
        <PatientTable report={report} />
        <ErrorSummary report={report} />
        <CriticalErrors report={report} />
        <AssessmentOrder report={report} />

        {/* Limitations */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" as const, color: "var(--slate-600)", marginBottom: 12 }}>
            LIMITATIONS
          </div>
          <div style={{ border: "1px solid var(--slate-300)", padding: "12px 16px", fontSize: 13, color: "var(--slate-600)", lineHeight: 1.5 }}>
            This assessment is for training purposes only. It does not constitute clinical certification or operational
            readiness validation. START protocol logic follows published national guidelines; jurisdictional protocols
            may vary. No patient data is stored or transmitted.
          </div>
        </div>

        <ExportButtons report={report} onNewSession={onNewSession} />
      </div>

      {/* Print-only footer */}
      <div className="print-footer" style={{ display: "none" }}>
        {APP_TITLE} {VERSION} | {SCENARIO} | Generated: {report.generatedAtLocal}
      </div>
    </>
  );
}
