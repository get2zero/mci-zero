import type { PatientProfile, ModalStep, Tag } from "../../state/types";
import type { Action } from "../../state/reducer";

type Props = {
  patient: PatientProfile;
  modalStep: ModalStep;
  airwayRevealed: boolean;
  assessed: boolean;
  userTag?: Tag;
  isCorrect?: boolean;
  errorType?: string;
  dispatch: React.Dispatch<Action>;
};

const TAG_LABELS: Record<Tag, string> = {
  RED: "Immediate",
  YELLOW: "Delayed",
  GREEN: "Minor",
  BLACK: "Expectant",
};

const TAG_COLORS: Record<Tag, string> = {
  RED: "#DC2626",
  YELLOW: "#D97706",
  GREEN: "#059669",
  BLACK: "#1F2937",
};

function getStepsForPatient(p: PatientProfile): ModalStep[] {
  const steps: ModalStep[] = ["context", "ambulatory", "breathing"];

  if (!p.breathingInitial) {
    steps.push("airway");
    if (!p.breathingAfterAirway) {
      steps.push("tag", "result");
      return steps;
    }
  }

  steps.push("resp", "perfusion", "mental", "tag", "result");
  return steps;
}

function getNextStep(patient: PatientProfile, currentStep: ModalStep): ModalStep | null {
  const steps = getStepsForPatient(patient);
  const idx = steps.indexOf(currentStep);
  if (idx < 0 || idx >= steps.length - 1) return null;
  return steps[idx + 1];
}

function getStepNumber(patient: PatientProfile, currentStep: ModalStep): { current: number; total: number } {
  const steps = getStepsForPatient(patient);
  return { current: steps.indexOf(currentStep) + 1, total: steps.length };
}

export default function PatientModal({
  patient,
  modalStep,
  airwayRevealed,
  assessed,
  userTag,
  isCorrect,
  errorType,
  dispatch,
}: Props) {
  const { current, total } = getStepNumber(patient, modalStep);
  const steps = getStepsForPatient(patient);

  const stepLabels: Record<ModalStep, string> = {
    context: "Context",
    ambulatory: "Walk",
    breathing: "Breathe",
    airway: "Airway",
    resp: "Rate",
    perfusion: "Perfusion",
    mental: "Mental",
    tag: "Tag",
    result: "Result",
  };

  const handleNext = () => {
    const next = getNextStep(patient, modalStep);
    if (next) dispatch({ type: "ADVANCE_STEP", nextStep: next });
  };

  const handleTag = (tag: Tag) => {
    dispatch({ type: "SUBMIT_TAG", patientId: patient.id, userTag: tag });
  };

  const handleClose = () => {
    dispatch({ type: "CLOSE_MODAL" });
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(15,35,55,0.7)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 100,
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget && modalStep !== "result") handleClose();
      }}
    >
      <div
        style={{
          backgroundColor: "#FFFFFF",
          width: "100%",
          maxWidth: 560,
          maxHeight: "90vh",
          overflow: "auto",
        }}
      >
        {/* Header */}
        <div
          style={{
            backgroundColor: "var(--navy-800)",
            color: "#FFFFFF",
            padding: "12px 16px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ fontWeight: 700, fontSize: 14 }}>
            PATIENT #{patient.id} — {patient.zone.charAt(0) + patient.zone.slice(1).toLowerCase()}{" "}
            {patient.zone === "COLLAPSED" ? "Wing" : patient.zone === "INTACT" ? "Corridor" : patient.zone === "STAIRWELL" ? "" : ""}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 12, opacity: 0.8 }}>
              Step {current}/{total}
            </span>
            {modalStep !== "result" && (
              <button
                onClick={handleClose}
                style={{
                  background: "none",
                  border: "none",
                  color: "#FFFFFF",
                  fontSize: 18,
                  cursor: "pointer",
                  padding: "0 4px",
                  fontFamily: "inherit",
                }}
              >
                &times;
              </button>
            )}
          </div>
        </div>

        {/* Step progress dots */}
        <div
          style={{
            display: "flex",
            gap: 8,
            padding: "12px 16px",
            borderBottom: "1px solid var(--slate-300)",
            flexWrap: "wrap",
          }}
        >
          {steps.filter(s => s !== "result").map((s) => {
            const idx = steps.indexOf(s);
            const curIdx = steps.indexOf(modalStep);
            const isDone = idx < curIdx;
            const isCurrent = s === modalStep;
            return (
              <div
                key={s}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  fontSize: 11,
                  color: isCurrent ? "var(--navy-800)" : isDone ? "var(--correct)" : "var(--slate-300)",
                  fontWeight: isCurrent ? 700 : 400,
                }}
              >
                <span>{isDone ? "\u25CF" : isCurrent ? "\u25CF" : "\u25CB"}</span>
                {stepLabels[s]}
              </div>
            );
          })}
        </div>

        {/* Step content */}
        <div style={{ padding: "24px 24px 32px" }}>
          {modalStep === "context" && (
            <>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" as const, color: "var(--slate-600)", marginBottom: 16 }}>
                PATIENT CONTEXT
              </div>
              <div style={{ fontSize: 13, color: "var(--slate-600)", marginBottom: 8 }}>
                <strong>Location:</strong> {patient.location}
              </div>
              <p style={{ fontSize: 15, lineHeight: 1.5, margin: "0 0 24px" }}>
                {patient.description}
              </p>
              <button onClick={handleNext} style={nextBtnStyle}>
                Begin Assessment &rsaquo;
              </button>
            </>
          )}

          {modalStep === "ambulatory" && (
            <>
              <div style={stepTitleStyle}>STEP 1: AMBULATORY CHECK</div>
              <p style={{ fontSize: 15, lineHeight: 1.5, margin: "0 0 8px" }}>
                Can this patient walk?
              </p>
              <div style={observationStyle}>
                <strong>Observation:</strong> "{patient.walkClue}"
              </div>
              <button onClick={handleNext} style={nextBtnStyle}>
                Next &rsaquo;
              </button>
            </>
          )}

          {modalStep === "breathing" && (
            <>
              <div style={stepTitleStyle}>STEP 2: BREATHING CHECK</div>
              <p style={{ fontSize: 15, lineHeight: 1.5, margin: "0 0 8px" }}>
                Is this patient breathing?
              </p>
              <div style={observationStyle}>
                <strong>Observation:</strong> "{patient.breathingClue}"
              </div>
              <button onClick={handleNext} style={nextBtnStyle}>
                Next &rsaquo;
              </button>
            </>
          )}

          {modalStep === "airway" && (
            <>
              <div style={stepTitleStyle}>STEP 2B: AIRWAY INTERVENTION</div>
              <p style={{ fontSize: 15, lineHeight: 1.5, margin: "0 0 16px" }}>
                Patient is not breathing. Reposition the airway.
              </p>
              {!airwayRevealed ? (
                <button
                  onClick={() => dispatch({ type: "REVEAL_AIRWAY" })}
                  style={{
                    padding: "12px 24px",
                    backgroundColor: "var(--navy-800)",
                    color: "#FFFFFF",
                    border: "none",
                    fontSize: 14,
                    fontWeight: 600,
                    cursor: "pointer",
                    borderRadius: 4,
                    fontFamily: "inherit",
                  }}
                >
                  Reposition Airway
                </button>
              ) : (
                <>
                  <div
                    style={{
                      backgroundColor: patient.breathingAfterAirway ? "#ECFDF5" : "#FEF2F2",
                      border: `1px solid ${patient.breathingAfterAirway ? "#059669" : "#DC2626"}`,
                      padding: "12px 16px",
                      marginBottom: 16,
                      fontSize: 14,
                      lineHeight: 1.5,
                    }}
                  >
                    <strong>Result:</strong>{" "}
                    {patient.breathingAfterAirway
                      ? `After repositioning: breathing resumes at ${patient.respiratoryRate} breaths/min`
                      : "After repositioning: still no breathing detected."}
                  </div>
                  <button onClick={handleNext} style={nextBtnStyle}>
                    Next &rsaquo;
                  </button>
                </>
              )}
            </>
          )}

          {modalStep === "resp" && (
            <>
              <div style={stepTitleStyle}>STEP 3: RESPIRATORY RATE</div>
              <p style={{ fontSize: 15, lineHeight: 1.5, margin: "0 0 8px" }}>
                Observed respiratory rate: <strong>{patient.respiratoryRate} breaths/min</strong>
              </p>
              <button onClick={handleNext} style={nextBtnStyle}>
                Next &rsaquo;
              </button>
            </>
          )}

          {modalStep === "perfusion" && (
            <>
              <div style={stepTitleStyle}>STEP 4: PERFUSION CHECK</div>
              <p style={{ fontSize: 15, lineHeight: 1.5, margin: "0 0 4px" }}>
                Capillary refill: <strong>{patient.capRefillSeconds !== null ? `${patient.capRefillSeconds} seconds` : "N/A"}</strong>
              </p>
              <p style={{ fontSize: 15, lineHeight: 1.5, margin: "0 0 16px" }}>
                Radial pulse: <strong>{patient.radialPulse ? "Present" : "Absent"}</strong>
              </p>
              <button onClick={handleNext} style={nextBtnStyle}>
                Next &rsaquo;
              </button>
            </>
          )}

          {modalStep === "mental" && (
            <>
              <div style={stepTitleStyle}>STEP 5: MENTAL STATUS</div>
              <p style={{ fontSize: 15, lineHeight: 1.5, margin: "0 0 8px" }}>
                Can the patient follow simple commands?
              </p>
              <div style={observationStyle}>
                <strong>Observation:</strong> "{patient.mentalStatusClue}"
              </div>
              <button onClick={handleNext} style={nextBtnStyle}>
                Next &rsaquo;
              </button>
            </>
          )}

          {modalStep === "tag" && (
            <>
              <div style={stepTitleStyle}>SELECT TRIAGE TAG</div>
              <p style={{ fontSize: 15, lineHeight: 1.5, margin: "0 0 24px" }}>
                Based on your assessment, select the appropriate triage category for this patient:
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {(["RED", "YELLOW", "GREEN", "BLACK"] as Tag[]).map((tag) => (
                  <button
                    key={tag}
                    onClick={() => handleTag(tag)}
                    style={{
                      minHeight: 56,
                      backgroundColor: "#FFFFFF",
                      border: `2px solid ${TAG_COLORS[tag]}`,
                      color: TAG_COLORS[tag],
                      fontSize: 16,
                      fontWeight: 700,
                      cursor: "pointer",
                      borderRadius: 4,
                      fontFamily: "inherit",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 2,
                    }}
                  >
                    <span>{tag}</span>
                    <span style={{ fontSize: 11, fontWeight: 400 }}>{TAG_LABELS[tag]}</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {modalStep === "result" && assessed && userTag && (
            <>
              {/* Tag banner */}
              <div
                style={{
                  backgroundColor: TAG_COLORS[userTag],
                  color: userTag === "YELLOW" ? "#1E293B" : "#FFFFFF",
                  padding: "12px 16px",
                  textAlign: "center",
                  fontWeight: 700,
                  fontSize: 16,
                  marginBottom: 24,
                }}
              >
                TAGGED: {userTag} ({TAG_LABELS[userTag].toUpperCase()})
              </div>

              {isCorrect ? (
                <>
                  <div style={{ fontSize: 20, fontWeight: 700, color: "var(--correct)", marginBottom: 16 }}>
                    &#10003; CORRECT
                  </div>
                  <p style={{ fontSize: 15, lineHeight: 1.5, margin: "0 0 24px" }}>
                    {patient.correctReason}
                  </p>
                </>
              ) : (
                <>
                  <div style={{ fontSize: 20, fontWeight: 700, color: "var(--incorrect)", marginBottom: 16 }}>
                    &#10007; INCORRECT
                  </div>
                  <p style={{ fontSize: 15, lineHeight: 1.5, margin: "0 0 4px" }}>
                    You tagged: <strong>{userTag}</strong> ({TAG_LABELS[userTag]})
                  </p>
                  <p style={{ fontSize: 15, lineHeight: 1.5, margin: "0 0 12px" }}>
                    Correct: <strong>{patient.correctTag}</strong> ({TAG_LABELS[patient.correctTag]})
                  </p>
                  <p style={{ fontSize: 15, lineHeight: 1.5, margin: "0 0 8px" }}>
                    {patient.correctReason}
                  </p>
                  <p style={{ fontSize: 13, color: "var(--slate-600)", margin: "0 0 24px" }}>
                    Error: {errorType}
                  </p>
                </>
              )}

              <button onClick={handleClose} style={nextBtnStyle}>
                Return to Scene &rsaquo;
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

const stepTitleStyle: React.CSSProperties = {
  fontSize: 11,
  fontWeight: 700,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: "var(--slate-600)",
  marginBottom: 16,
};

const observationStyle: React.CSSProperties = {
  backgroundColor: "var(--slate-100)",
  border: "1px solid var(--slate-300)",
  padding: "12px 16px",
  fontSize: 14,
  lineHeight: 1.5,
  fontStyle: "italic",
  marginBottom: 24,
};

const nextBtnStyle: React.CSSProperties = {
  padding: "12px 32px",
  backgroundColor: "var(--navy-800)",
  color: "#FFFFFF",
  border: "none",
  fontSize: 14,
  fontWeight: 600,
  cursor: "pointer",
  borderRadius: 4,
  fontFamily: "inherit",
  display: "block",
  marginLeft: "auto",
};
