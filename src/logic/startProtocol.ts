import type { PatientProfile, Tag, CorrectTrigger } from "../state/types";

export function computeCorrectTag(p: PatientProfile): { tag: Tag; trigger: CorrectTrigger } {
  if (p.canWalk) return { tag: "GREEN", trigger: "AMBULATORY" };
  if (!p.breathingInitial) {
    if (!p.breathingAfterAirway) return { tag: "BLACK", trigger: "APNEA_AFTER_AIRWAY" };
    // breathing restored — fall through to check RR/perfusion/mental
  }
  if (p.respiratoryRate > 30) return { tag: "RED", trigger: "RR_OVER_30" };
  if ((p.capRefillSeconds !== null && p.capRefillSeconds > 2) || !p.radialPulse)
    return { tag: "RED", trigger: "PERFUSION_FAIL" };
  if (!p.followsCommands) return { tag: "RED", trigger: "MENTAL_STATUS_FAIL" };
  return { tag: "YELLOW", trigger: "DELAYED_STABLE" };
}

export function validatePatients(patients: PatientProfile[]): string[] {
  const errors: string[] = [];
  for (const p of patients) {
    const computed = computeCorrectTag(p);
    if (computed.tag !== p.correctTag) {
      errors.push(`Patient #${p.id}: hardcoded tag=${p.correctTag} but computed=${computed.tag}`);
    }
    if (computed.trigger !== p.correctTrigger) {
      errors.push(`Patient #${p.id}: hardcoded trigger=${p.correctTrigger} but computed=${computed.trigger}`);
    }
  }
  return errors;
}
