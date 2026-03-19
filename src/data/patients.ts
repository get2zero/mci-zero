import type { PatientProfile } from "../state/types";

export const PATIENTS: PatientProfile[] = [
  // === GREEN (3) ===
  {
    id: 1, x: 120, y: 410, zone: "EXTERIOR",
    location: "Exterior parking area, near building entrance",
    description: "Adult female, ~25, standing, holding left arm, appears distressed but mobile.",
    canWalk: true,
    walkClue: "Patient is standing and walks toward you when you call out for ambulatory patients.",
    breathingInitial: true, breathingClue: "Normal chest rise and fall.", breathingAfterAirway: null,
    respiratoryRate: 18, capRefillSeconds: 1.5, radialPulse: true,
    followsCommands: true, mentalStatusClue: "Responds clearly, gives her name.",
    correctTag: "GREEN", correctTrigger: "AMBULATORY",
    correctReason: "Patient is ambulatory — tagged Minor per START Step 1."
  },
  {
    id: 2, x: 480, y: 420, zone: "EXTERIOR",
    location: "Exterior sidewalk, 20 meters from collapse",
    description: "Adult male, ~50, walking slowly, coughing, minor lacerations on face.",
    canWalk: true,
    walkClue: "Patient walked to the collection point independently when directed.",
    breathingInitial: true, breathingClue: "Coughing but clearly breathing.", breathingAfterAirway: null,
    respiratoryRate: 22, capRefillSeconds: 1.8, radialPulse: true,
    followsCommands: true, mentalStatusClue: "Tells you his name and describes what happened.",
    correctTag: "GREEN", correctTrigger: "AMBULATORY",
    correctReason: "Patient is ambulatory — tagged Minor per START Step 1."
  },
  {
    id: 3, x: 300, y: 400, zone: "EXTERIOR",
    location: "Exterior, near fire truck",
    description: "Teenager, ~16, standing, superficial burns on forearms, crying.",
    canWalk: true,
    walkClue: "Patient walks over to you when called.",
    breathingInitial: true, breathingClue: "Breathing normally despite crying.", breathingAfterAirway: null,
    respiratoryRate: 20, capRefillSeconds: 1.0, radialPulse: true,
    followsCommands: true, mentalStatusClue: "Responds to name, follows your directions.",
    correctTag: "GREEN", correctTrigger: "AMBULATORY",
    correctReason: "Patient is ambulatory — tagged Minor per START Step 1."
  },

  // === YELLOW (4) ===
  {
    id: 4, x: 160, y: 240, zone: "INTACT",
    location: "Intact corridor, ground floor, near exit",
    description: "Adult male, ~35, lying on floor, conscious, controlled bleeding from forehead laceration.",
    canWalk: false,
    walkClue: "Patient shakes his head, says his legs feel weak, does not attempt to stand.",
    breathingInitial: true, breathingClue: "Chest rising steadily.", breathingAfterAirway: null,
    respiratoryRate: 20, capRefillSeconds: 1.8, radialPulse: true,
    followsCommands: true, mentalStatusClue: "Squeezes your hand firmly on command, tells you his name.",
    correctTag: "YELLOW", correctTrigger: "DELAYED_STABLE",
    correctReason: "Non-ambulatory; RR 20 (≤30); cap refill 1.8s (≤2); follows commands — Delayed."
  },
  {
    id: 5, x: 140, y: 120, zone: "INTACT",
    location: "Stairwell area, second floor landing",
    description: "Adult female, ~45, sitting against wall, leg splinted with makeshift bandage, alert and talking.",
    canWalk: false,
    walkClue: "Patient cannot bear weight on her injured leg, does not stand.",
    breathingInitial: true, breathingClue: "Breathing normally, speaking full sentences.", breathingAfterAirway: null,
    respiratoryRate: 18, capRefillSeconds: 1.5, radialPulse: true,
    followsCommands: true, mentalStatusClue: "Clearly follows all your instructions, oriented.",
    correctTag: "YELLOW", correctTrigger: "DELAYED_STABLE",
    correctReason: "Non-ambulatory; RR 18 (≤30); cap refill 1.5s (≤2); follows commands — Delayed."
  },
  {
    id: 6, x: 180, y: 280, zone: "INTACT",
    location: "Intact corridor, near collapsed section boundary",
    description: "Adult male, ~55, lying on back, reporting severe back pain, refusing to move, fully conscious.",
    canWalk: false,
    walkClue: "Patient says he cannot move his legs properly, remains lying down.",
    breathingInitial: true, breathingClue: "Breathing steadily at a normal rate.", breathingAfterAirway: null,
    respiratoryRate: 16, capRefillSeconds: 1.3, radialPulse: true,
    followsCommands: true, mentalStatusClue: "Answers questions appropriately, grips your hand firmly.",
    correctTag: "YELLOW", correctTrigger: "DELAYED_STABLE",
    correctReason: "Non-ambulatory; RR 16 (≤30); cap refill 1.3s (≤2); follows commands — Delayed."
  },
  {
    id: 7, x: 240, y: 300, zone: "INTACT",
    location: "Ground floor room, partially blocked by fallen ceiling tiles",
    description: "Adult female, ~30, lying on her side, arm trapped under debris, moaning.",
    canWalk: false,
    walkClue: "Patient is pinned by debris and cannot stand.",
    breathingInitial: true, breathingClue: "Breathing visible, moaning audibly.", breathingAfterAirway: null,
    respiratoryRate: 22, capRefillSeconds: 1.9, radialPulse: true,
    followsCommands: true, mentalStatusClue: "Opens eyes when you speak, squeezes your hand on command.",
    correctTag: "YELLOW", correctTrigger: "DELAYED_STABLE",
    correctReason: "Non-ambulatory; RR 22 (≤30); cap refill 1.9s (≤2); follows commands — Delayed."
  },

  // === RED (5) — each triggered by a DIFFERENT criterion ===
  {
    id: 8, x: 520, y: 140, zone: "COLLAPSED",
    location: "Collapsed section, partially buried in rubble",
    description: "Adult male, ~40, trapped from waist down, face visible, rapid shallow breathing.",
    canWalk: false,
    walkClue: "Patient is trapped under heavy debris, cannot move.",
    breathingInitial: true, breathingClue: "Rapid, shallow chest movements visible.", breathingAfterAirway: null,
    respiratoryRate: 34, capRefillSeconds: 2.5, radialPulse: true,
    followsCommands: true, mentalStatusClue: "Responds to your voice but speech is slurred.",
    correctTag: "RED", correctTrigger: "RR_OVER_30",
    correctReason: "Respiratory rate 34/min exceeds 30/min threshold — Immediate."
  },
  {
    id: 9, x: 320, y: 260, zone: "STAIRWELL",
    location: "Stairwell, ground floor, near exit door",
    description: "Adult male, ~28, lying on stairs, leg bent at unnatural angle, screaming in pain.",
    canWalk: false,
    walkClue: "Patient cannot stand due to obvious leg fracture.",
    breathingInitial: true, breathingClue: "Breathing fast, yelling intermittently.", breathingAfterAirway: null,
    respiratoryRate: 36, capRefillSeconds: 1.5, radialPulse: true,
    followsCommands: true, mentalStatusClue: "Responds to questions clearly, grabs your arm.",
    correctTag: "RED", correctTrigger: "RR_OVER_30",
    correctReason: "Respiratory rate 36/min exceeds 30/min threshold — Immediate."
  },
  {
    id: 10, x: 400, y: 230, zone: "COLLAPSED",
    location: "Collapsed wing hallway, near structural beam",
    description: "Adult male, ~45, sitting against wall, holding abdomen, alert but sweating heavily.",
    canWalk: false,
    walkClue: "Patient refuses to stand, guarding his abdomen.",
    breathingInitial: true, breathingClue: "Breathing present, somewhat rapid.", breathingAfterAirway: null,
    respiratoryRate: 28, capRefillSeconds: 3.5, radialPulse: true,
    followsCommands: true, mentalStatusClue: "Answers your questions, oriented but visibly anxious.",
    correctTag: "RED", correctTrigger: "PERFUSION_FAIL",
    correctReason: "Capillary refill 3.5s exceeds 2s threshold — Immediate."
  },
  {
    id: 11, x: 100, y: 190, zone: "INTACT",
    location: "Intact wing, office room",
    description: "Adult female, ~38, lying on floor, head wound, eyes open but confused.",
    canWalk: false,
    walkClue: "Patient does not attempt to stand, appears dazed and disoriented.",
    breathingInitial: true, breathingClue: "Breathing steadily.", breathingAfterAirway: null,
    respiratoryRate: 20, capRefillSeconds: 1.8, radialPulse: true,
    followsCommands: false, mentalStatusClue: "Opens eyes but does not follow commands. Mumbles incomprehensibly.",
    correctTag: "RED", correctTrigger: "MENTAL_STATUS_FAIL",
    correctReason: "Cannot follow simple commands — Immediate per mental status check."
  },
  {
    id: 12, x: 600, y: 320, zone: "COLLAPSED",
    location: "Collapsed section, near exterior wall",
    description: "Adult male, ~30, lying on back, not breathing, face showing cyanosis.",
    canWalk: false,
    walkClue: "Patient is motionless, no response to your calls.",
    breathingInitial: false, breathingClue: "No chest movement. Cyanosis visible around lips.",
    breathingAfterAirway: true,
    respiratoryRate: 10, capRefillSeconds: 3.2, radialPulse: false,
    followsCommands: false, mentalStatusClue: "Gasping sounds but does not respond to commands.",
    correctTag: "RED", correctTrigger: "PERFUSION_FAIL",
    correctReason: "Airway repositioning restored breathing. Cap refill 3.2s + absent radial pulse — Immediate."
  },

  // === BLACK (3) ===
  {
    id: 13, x: 540, y: 100, zone: "COLLAPSED",
    location: "Collapsed section, center of rubble field",
    description: "Adult female, ~55, lying motionless, face covered in dust, no visible movement.",
    canWalk: false,
    walkClue: "Patient is motionless. No response to calls or touch.",
    breathingInitial: false, breathingClue: "No chest rise or fall observed.",
    breathingAfterAirway: false,
    respiratoryRate: 0, capRefillSeconds: null, radialPulse: false,
    followsCommands: false, mentalStatusClue: "No response.",
    correctTag: "BLACK", correctTrigger: "APNEA_AFTER_AIRWAY",
    correctReason: "No breathing even after airway repositioning — Expectant."
  },
  {
    id: 14, x: 680, y: 80, zone: "COLLAPSED",
    location: "Collapsed wing, deep in debris field",
    description: "Adult male, ~70, lying face down, partially covered by concrete, no movement.",
    canWalk: false,
    walkClue: "Patient does not respond. Body appears limp.",
    breathingInitial: false, breathingClue: "No breathing detected.",
    breathingAfterAirway: false,
    respiratoryRate: 0, capRefillSeconds: null, radialPulse: false,
    followsCommands: false, mentalStatusClue: "No response.",
    correctTag: "BLACK", correctTrigger: "APNEA_AFTER_AIRWAY",
    correctReason: "No breathing even after airway repositioning — Expectant."
  },
  {
    id: 15, x: 720, y: 180, zone: "COLLAPSED",
    location: "Second floor, collapsed room",
    description: "Adult female, ~40, crushed under heavy structural beam, no signs of life.",
    canWalk: false,
    walkClue: "Patient is trapped and motionless.",
    breathingInitial: false, breathingClue: "No respiratory effort detected.",
    breathingAfterAirway: false,
    respiratoryRate: 0, capRefillSeconds: null, radialPulse: false,
    followsCommands: false, mentalStatusClue: "No response.",
    correctTag: "BLACK", correctTrigger: "APNEA_AFTER_AIRWAY",
    correctReason: "No breathing even after airway repositioning — Expectant."
  }
];
