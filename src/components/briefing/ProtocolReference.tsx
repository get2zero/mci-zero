export default function ProtocolReference() {
  return (
    <div style={{ fontFamily: "monospace", fontSize: 13, lineHeight: 1.6, whiteSpace: "pre-wrap", padding: "16px 0" }}>
{`Can the patient WALK?  →  YES → GREEN (Minor)
                       →  NO  ↓
Is the patient BREATHING?  →  NO → Reposition airway
                                   → Still no → BLACK (Expectant)
                                   → Yes     → continue ↓
                           →  YES ↓
RESPIRATORY RATE > 30?  →  YES → RED (Immediate)
                        →  NO  ↓
CAPILLARY REFILL > 2s OR NO RADIAL PULSE?  →  YES → RED (Immediate)
                                           →  NO  ↓
FOLLOWS SIMPLE COMMANDS?  →  NO → RED (Immediate)
                          →  YES → YELLOW (Delayed)`}
    </div>
  );
}
