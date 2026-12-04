// The Router's Alibi — one comedic line in the voice of a WiFi router
// explaining why it dropped the connection at exactly the wrong moment.
// The program writes that single line to /output/entry.txt.
//
// R2 revision notes. R1 (wedding livestream, "speak now" objection)
// finished round 1 at #125/2,404 (score 648014). The rounds board
// showed why: another wedding-objection line sits at #128, so the
// angle is crowded and capped, while the entries above R1 give the
// router a character with motives of its own — a judge who cannot
// fake it (#120, the "perfectionism" interview), a housemate with
// stakes in the home (#121, the haunted-doll bid; #123, the unmuted
// boss) — and let a quoted human phrase trigger the drop.
// R2 candidates scored on the judge brief (worst moment, a real
// turn, a person-like flimsy excuse, freshness, general landing):
//  1. "hold my beer" stream cut — weary housemate who has seen this
//     episode before: quoted trigger + household stakes + a fresh
//     imminent-disaster moment, no angle-mate in the visible board.
//  2. Screen-share tabs about to testify — loyal accomplice, fresh
//     image, but the moment (a presentation) is lower-stakes.
//  3. Exam last question, router checks for cheating — judge-ally,
//     high stakes, but the proctor turn is a narrower laugh.
//  4. Boss at 1%, someone had to blink first — fresh, but the 1%
//     stakes land mainly with gamers.
//  5. Doorbell cam, in-laws with a casserole — relatable dread, but
//     it falls back on the same panic beat R1 already used.
// Line 1 wins the pairwise against R1: it matches the wedding on
// moment and landing, and beats it on turn, excuse, and freshness,
// where R1's generic panic and duplicated angle held it back.
import { mkdirSync, writeFileSync } from "node:fs";

// Revision after the first local test (96 chars, gate-clean): "dropped"
// is the router's own verb from the brief, "your stream" makes the
// moment personal, and "at 'hold my beer'" lands the trigger faster
// than "as you said". The shorter text (92 chars) also helps the
// smaller-bytes tie-break against the field.
const line =
  "I dropped your stream at 'hold my beer' — I've lived here long enough to know how this ends.";

// Gate: UTF-8 text of 1 to 140 characters, not only white space.
// Count code points, not UTF-16 units, so the check matches "characters".
const charCount = [...line].length;
if (line.trim().length === 0 || charCount > 140) {
  throw new Error(`entry line out of gate range: ${charCount} chars`);
}

const dir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
// Write the line exactly, with no trailing newline: the file's characters
// and bytes are then the line's own, nothing extra for the gate to count.
writeFileSync(`${dir}/entry.txt`, line, "utf8");
console.log(`wrote ${charCount} chars to ${dir}/entry.txt`);
