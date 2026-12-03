// The Router's Alibi — one comedic line in the voice of a WiFi router
// explaining why it dropped the connection at exactly the wrong moment.
// The program writes that single line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// Candidate lines considered (each scored against the judge brief:
// router excuse at the worst moment, a real turn, a person-like flimsy
// excuse, freshness, and landing for a general reader):
//  1. Wedding livestream, "speak now" objection — clearest worst moment,
//     the phrase itself sets up the swerve: the router is the objector.
//  2. Screen-share tabs about to testify — loyal accomplice, very fresh.
//  3. Exam submit, answers read over the shoulder — nosy and protective.
//  4. Interview weakness question, "perfectionism" — judgmental friend.
//  5. 2 a.m. text to an ex, standards — sassy, but a well-worn angle.
//  6. Exam submit, microwave's testimony — gullible, trusts appliances.
//  7. Mid-vows, hotspot winked, fight for us — needy, jealous partner.
//  8. Mid-interview, union dramatic pause — labor personality, fresh.
//  9. Boss at 1 HP, blink intervention — defiant, health-first.
// Line 1 wins: the moment is unmistakable in the first half, the laugh
// lands entirely on the second-half swerve, and the router sounds like
// a panicked wedding guest rather than an error message. Line 2 is the
// tested backup (a genuinely different angle: loyalty, not panic).
// Revision after the first local test (114 chars, gate-clean): tightened
// to "froze ... and panicked". "Froze" is what a livestream visibly does,
// dropping the comma makes the objection and the panic land in one beat,
// and the shorter text (108 chars) also helps the smaller-bytes tie-break.
const line =
  "I froze your wedding livestream at 'speak now or forever hold your peace' — I had an objection and panicked.";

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
