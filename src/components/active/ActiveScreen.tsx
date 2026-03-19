import type { AppState } from "../../state/types";
import type { Action } from "../../state/reducer";
import HUD from "./HUD";
import SceneMap from "./SceneMap";
import PatientModal from "./PatientModal";

type Props = {
  state: AppState;
  dispatch: React.Dispatch<Action>;
};

export default function ActiveScreen({ state, dispatch }: Props) {
  const currentPatient = state.currentPatientId !== null
    ? state.patients.find((p) => p.id === state.currentPatientId) ?? null
    : null;

  const assessedRun = state.currentPatientId !== null
    ? state.assessed[state.currentPatientId]
    : undefined;

  return (
    <>
      <HUD
        timerRemainingSeconds={state.timerRemainingSeconds}
        assessedCount={Object.keys(state.assessed).length}
        totalPatients={state.patients.length}
        dispatch={dispatch}
      />
      <SceneMap
        patients={state.patients}
        assessed={state.assessed}
        dispatch={dispatch}
      />
      {currentPatient && state.modalStep && (
        <PatientModal
          patient={currentPatient}
          modalStep={state.modalStep}
          airwayRevealed={state.airwayRevealed}
          assessed={!!assessedRun}
          userTag={assessedRun?.userTag}
          isCorrect={assessedRun?.isCorrect}
          errorType={assessedRun?.errorType}
          dispatch={dispatch}
        />
      )}
    </>
  );
}
