export type Zone = "EXTERIOR" | "INTACT" | "COLLAPSED" | "STAIRWELL";
export type Tag = "GREEN" | "YELLOW" | "RED" | "BLACK";
export type Phase = "briefing" | "active" | "report";

export type CorrectTrigger =
  | "AMBULATORY"
  | "APNEA_AFTER_AIRWAY"
  | "RR_OVER_30"
  | "PERFUSION_FAIL"
  | "MENTAL_STATUS_FAIL"
  | "DELAYED_STABLE";

export type ErrorType =
  | "NONE"
  | "OVER_TRIAGE"
  | "UNDER_TRIAGE"
  | "MISSED_HIGH_RESP_RATE"
  | "MISSED_PERFUSION_FAIL"
  | "MISSED_MENTAL_STATUS_FAIL"
  | "PREMATURE_BLACK_TAG"
  | "WALKING_MISCLASSIFIED"
  | "NOT_ASSESSED";

export type PatientProfile = {
  id: number;
  x: number;
  y: number;
  zone: Zone;
  location: string;
  description: string;

  canWalk: boolean;
  walkClue: string;

  breathingInitial: boolean;
  breathingClue: string;
  breathingAfterAirway: boolean | null;

  respiratoryRate: number;
  capRefillSeconds: number | null;
  radialPulse: boolean;

  followsCommands: boolean;
  mentalStatusClue: string;

  correctTag: Tag;
  correctReason: string;
  correctTrigger: CorrectTrigger;
};

export type VictimRun = {
  patientId: number;
  assessmentOrder: number;
  openedAt: string;
  closedAt: string;
  timeSpentSeconds: number;
  userTag: Tag;
  correctTag: Tag;
  isCorrect: boolean;
  errorType: ErrorType;
  errorDetail: string;
  criticalError: boolean;
};

export type ModalStep =
  | "context"
  | "ambulatory"
  | "breathing"
  | "airway"
  | "resp"
  | "perfusion"
  | "mental"
  | "tag"
  | "result";

export type AppState = {
  phase: Phase;
  timerMinutes: 10 | 15 | 20;
  timerRemainingSeconds: number;
  sessionStartIso: string | null;
  sessionEndIso: string | null;

  patients: PatientProfile[];
  assessed: Record<number, VictimRun>;
  assessmentOrderCounter: number;

  currentPatientId: number | null;
  modalStep: ModalStep | null;
  modalOpenedIso: string | null;
  airwayRevealed: boolean;
};

export type AfterActionReport = {
  appTitle: string;
  scenario: string;
  protocol: string;
  version: string;
  releaseDate: string;
  generatedAtLocal: string;
  timerMinutes: number;
  durationSeconds: number;

  assessedCount: number;
  unassessedCount: number;
  correctCount: number;
  accuracyPct: number;
  avgTimePerPatientSeconds: number;
  criticalErrorCount: number;
  errorCounts: Record<ErrorType, number>;

  rows: Array<{
    patientId: number;
    zone: Zone;
    location: string;
    keyFinding: string;
    userTag: Tag | null;
    correctTag: Tag;
    isCorrect: boolean;
    assessmentOrder: number | null;
    timeSpentSeconds: number | null;
    errorType: ErrorType;
    errorDetail: string;
  }>;
};
