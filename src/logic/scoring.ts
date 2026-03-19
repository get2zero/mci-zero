import type { PatientProfile, Tag, ErrorType } from "../state/types";

const SEVERITY: Record<Tag, number> = { GREEN: 0, YELLOW: 1, RED: 2, BLACK: 3 };

export function computeScoring(
  profile: PatientProfile,
  userTag: Tag
): { errorType: ErrorType; errorDetail: string; criticalError: boolean } {
  const { correctTag, correctTrigger } = profile;

  if (userTag === correctTag) {
    return { errorType: "NONE", errorDetail: "", criticalError: false };
  }

  // Direction
  const direction: ErrorType = SEVERITY[userTag] > SEVERITY[correctTag] ? "OVER_TRIAGE" : "UNDER_TRIAGE";

  // Primary reason code
  let errorType: ErrorType = direction;
  switch (correctTrigger) {
    case "AMBULATORY":
      if (userTag !== "GREEN") errorType = "WALKING_MISCLASSIFIED";
      break;
    case "RR_OVER_30":
      if (userTag !== "RED") errorType = "MISSED_HIGH_RESP_RATE";
      break;
    case "PERFUSION_FAIL":
      if (userTag !== "RED") errorType = "MISSED_PERFUSION_FAIL";
      break;
    case "MENTAL_STATUS_FAIL":
      if (userTag !== "RED") errorType = "MISSED_MENTAL_STATUS_FAIL";
      break;
  }

  // PREMATURE_BLACK_TAG: keyed off airway-restored condition, NOT correctTrigger
  if (!profile.breathingInitial && profile.breathingAfterAirway === true
      && correctTag === "RED" && userTag === "BLACK") {
    errorType = "PREMATURE_BLACK_TAG";
  }

  // Critical error flag
  const criticalError =
    (correctTag === "RED" && ["YELLOW", "GREEN", "BLACK"].includes(userTag)) ||
    (!profile.breathingInitial && profile.breathingAfterAirway === true
      && correctTag === "RED" && userTag === "BLACK");

  // Human-readable detail
  const errorDetail = `Tagged ${userTag} but correct is ${correctTag}: ${profile.correctReason}`;

  return { errorType, errorDetail, criticalError };
}
