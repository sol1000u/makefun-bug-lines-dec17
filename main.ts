// Self-Incriminating Bug Lines entry.
// Gate (from kit RULES.txt): /output/entry.txt, UTF-8, 1-200 characters,
// not only white space. One subject line, reporter obviously at fault.
//
// Candidates drafted and weighed (subject-line voice, one breath,
// general audience, punchline last):
// 1. "URGENT: the app did exactly what I told it to, and I need that stopped immediately"
//    - clean reversal, but abstract: no concrete blunder to picture.
// 2. "Bug: app keeps logging me out every time I click Log Out"
//    - instantly clear, but a stock complaint shape; little surprise left.
// 3. "URGENT: I typed my password as my username, and now the app cheerfully greets me by my password"
//    - visual and fresh, but longer and the turn arrives early.
// 4. "P0: I set Do Not Disturb, then slept through the emergency I told it not to disturb me for"
//    - relatable, yet the wording explains itself instead of snapping shut.
// 5. "Bug: I muted the app, then missed every alert it failed to make a sound for"
//    - neat paradox, softer stakes than the winner.
// 6. "URGENT: I told it to remind me later and it has the nerve to remind me later"
//    - funny voice, but "later" repeats without a concrete mistake.
// 7. "P0: I threw my phone in the lake and the app still will not sync"
//    - vivid, but the fault is so extreme it reads as a gag, not a ticket.
// 8. CHOSEN: "P0: I clicked 'Yes, delete everything' six times and the app finally believed me"
//    - P0 subject-line urgency, a specific repeated click anyone recognises,
//      real stakes in "delete everything", and the turn lands on the last
//      two words: the app's only crime was believing the reporter.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry = "P0: I clicked 'Yes, delete everything' six times and the app finally believed me";

// Validate against the kit gate before writing anything. The extra
// guards keep it a clean ticket subject line: no padding, no doubled
// spaces, and it must open with a severity tag like a real P0 report.
if (entry.trim().length === 0) throw new Error("entry is only white space");
if (entry !== entry.trim()) throw new Error("entry must not be padded");
if ([...entry].length < 1 || [...entry].length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${[...entry].length}`);
}
if (/[\r\n]/.test(entry)) throw new Error("entry must be a single line");
if (/ {2,}/.test(entry)) throw new Error("entry must not double spaces");
if (/https?:\/\//i.test(entry)) throw new Error("entry must not contain links");
if (!/^P0: /.test(entry)) throw new Error("entry must open with its P0 tag");

const outPath = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
// No trailing newline: the gate reads the file as the one subject line,
// and an exact 80-byte file leaves no room for a judge to see a blank
// second line that was never part of the joke.
writeFileSync(outPath, entry, "utf8");
console.log(`wrote ${[...entry].length} characters to ${outPath}`);
console.log(entry);
