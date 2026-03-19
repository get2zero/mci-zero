import type { AppState, AfterActionReport, ErrorType, CorrectTrigger } from "../state/types";
import { APP_TITLE, SCENARIO, PROTOCOL, VERSION, RELEASE_DATE } from "../constants";

function keyFindingFromTrigger(trigger: CorrectTrigger): string {
  switch (trigger) {
    case "AMBULATORY": return "Ambulatory";
    case "APNEA_AFTER_AIRWAY": return "Apnea after airway";
    case "RR_OVER_30": return "RR >30";
    case "PERFUSION_FAIL": return "Perfusion failure";
    case "MENTAL_STATUS_FAIL": return "Mental status fail";
    case "DELAYED_STABLE": return "Stable / delayed";
  }
}

export function buildAfterActionReport(state: AppState): AfterActionReport {
  const now = new Date();
  const generatedAtLocal = now.toLocaleString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    timeZoneName: "short",
  });

  const sessionStart = state.sessionStartIso ? new Date(state.sessionStartIso).getTime() : now.getTime();
  const sessionEnd = state.sessionEndIso ? new Date(state.sessionEndIso).getTime() : now.getTime();
  const durationSeconds = Math.round((sessionEnd - sessionStart) / 1000);

  const allErrorTypes: ErrorType[] = [
    "NONE", "OVER_TRIAGE", "UNDER_TRIAGE", "MISSED_HIGH_RESP_RATE",
    "MISSED_PERFUSION_FAIL", "MISSED_MENTAL_STATUS_FAIL",
    "PREMATURE_BLACK_TAG", "WALKING_MISCLASSIFIED", "NOT_ASSESSED"
  ];
  const errorCounts: Record<ErrorType, number> = {} as Record<ErrorType, number>;
  for (const et of allErrorTypes) errorCounts[et] = 0;

  const rows = state.patients.map((p) => {
    const run = state.assessed[p.id];
    if (run) {
      errorCounts[run.errorType]++;
      return {
        patientId: p.id,
        zone: p.zone,
        location: p.location,
        keyFinding: keyFindingFromTrigger(p.correctTrigger),
        userTag: run.userTag,
        correctTag: p.correctTag,
        isCorrect: run.isCorrect,
        assessmentOrder: run.assessmentOrder,
        timeSpentSeconds: run.timeSpentSeconds,
        errorType: run.errorType,
        errorDetail: run.errorDetail,
      };
    } else {
      errorCounts["NOT_ASSESSED"]++;
      return {
        patientId: p.id,
        zone: p.zone,
        location: p.location,
        keyFinding: keyFindingFromTrigger(p.correctTrigger),
        userTag: null,
        correctTag: p.correctTag,
        isCorrect: false,
        assessmentOrder: null,
        timeSpentSeconds: null,
        errorType: "NOT_ASSESSED" as ErrorType,
        errorDetail: "Patient was not assessed during the session.",
      };
    }
  });

  const assessedCount = Object.keys(state.assessed).length;
  const unassessedCount = state.patients.length - assessedCount;
  const correctCount = Object.values(state.assessed).filter((r) => r.isCorrect).length;
  const accuracyPct = assessedCount > 0 ? Math.round((correctCount / assessedCount) * 1000) / 10 : 0;
  const totalTime = Object.values(state.assessed).reduce((sum, r) => sum + r.timeSpentSeconds, 0);
  const avgTimePerPatientSeconds = assessedCount > 0 ? Math.round((totalTime / assessedCount) * 10) / 10 : 0;
  const criticalErrorCount = Object.values(state.assessed).filter((r) => r.criticalError).length;

  return {
    appTitle: APP_TITLE,
    scenario: SCENARIO,
    protocol: PROTOCOL,
    version: VERSION,
    releaseDate: RELEASE_DATE,
    generatedAtLocal,
    timerMinutes: state.timerMinutes,
    durationSeconds,
    assessedCount,
    unassessedCount,
    correctCount,
    accuracyPct,
    avgTimePerPatientSeconds,
    criticalErrorCount,
    errorCounts,
    rows,
  };
}
