import type { AppState, ModalStep, Tag } from "./types";
import { PATIENTS } from "../data/patients";
import { computeScoring } from "../logic/scoring";

export type Action =
  | { type: "SET_TIMER"; minutes: 10 | 15 | 20 }
  | { type: "START_SESSION" }
  | { type: "TICK" }
  | { type: "END_SESSION"; reason: "COMPLETE" | "EXPIRE" | "EARLY" }
  | { type: "OPEN_PATIENT"; patientId: number }
  | { type: "ADVANCE_STEP"; nextStep: ModalStep }
  | { type: "REVEAL_AIRWAY" }
  | { type: "SUBMIT_TAG"; patientId: number; userTag: Tag }
  | { type: "CLOSE_MODAL" };

export const initialState: AppState = {
  phase: "briefing",
  timerMinutes: 15,
  timerRemainingSeconds: 15 * 60,
  sessionStartIso: null,
  sessionEndIso: null,
  patients: PATIENTS,
  assessed: {},
  assessmentOrderCounter: 0,
  currentPatientId: null,
  modalStep: null,
  modalOpenedIso: null,
  airwayRevealed: false,
};

export function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "SET_TIMER":
      return {
        ...state,
        timerMinutes: action.minutes,
        timerRemainingSeconds: action.minutes * 60,
      };

    case "START_SESSION":
      return {
        ...state,
        phase: "active",
        sessionStartIso: new Date().toISOString(),
        timerRemainingSeconds: state.timerMinutes * 60,
      };

    case "TICK": {
      const next = state.timerRemainingSeconds - 1;
      if (next <= 0) {
        return {
          ...state,
          timerRemainingSeconds: 0,
          phase: "report",
          sessionEndIso: new Date().toISOString(),
          currentPatientId: null,
          modalStep: null,
        };
      }
      return { ...state, timerRemainingSeconds: next };
    }

    case "END_SESSION":
      return {
        ...state,
        phase: "report",
        sessionEndIso: new Date().toISOString(),
        currentPatientId: null,
        modalStep: null,
      };

    case "OPEN_PATIENT":
      return {
        ...state,
        currentPatientId: action.patientId,
        modalStep: "context",
        modalOpenedIso: new Date().toISOString(),
        airwayRevealed: false,
      };

    case "ADVANCE_STEP":
      return { ...state, modalStep: action.nextStep };

    case "REVEAL_AIRWAY":
      return { ...state, airwayRevealed: true };

    case "SUBMIT_TAG": {
      const patient = state.patients.find((p) => p.id === action.patientId);
      if (!patient) return state;

      const scoring = computeScoring(patient, action.userTag);
      const newOrder = state.assessmentOrderCounter + 1;
      const closedAt = new Date().toISOString();
      const openedAt = state.modalOpenedIso || closedAt;
      const timeSpentSeconds = Math.round((new Date(closedAt).getTime() - new Date(openedAt).getTime()) / 1000);

      const newAssessed = {
        ...state.assessed,
        [action.patientId]: {
          patientId: action.patientId,
          assessmentOrder: newOrder,
          openedAt,
          closedAt,
          timeSpentSeconds,
          userTag: action.userTag,
          correctTag: patient.correctTag,
          isCorrect: action.userTag === patient.correctTag,
          errorType: scoring.errorType,
          errorDetail: scoring.errorDetail,
          criticalError: scoring.criticalError,
        },
      };

      const allAssessed = Object.keys(newAssessed).length >= state.patients.length;

      return {
        ...state,
        assessed: newAssessed,
        assessmentOrderCounter: newOrder,
        modalStep: "result",
        ...(allAssessed
          ? {
              phase: "report",
              sessionEndIso: new Date().toISOString(),
            }
          : {}),
      };
    }

    case "CLOSE_MODAL":
      return {
        ...state,
        currentPatientId: null,
        modalStep: null,
      };

    default:
      return state;
  }
}
