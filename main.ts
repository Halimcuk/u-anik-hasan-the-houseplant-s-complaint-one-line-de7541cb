// The Houseplant's Complaint, One Line
// make.fun bounty: u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb
//
// The entry: one text message a thirsty houseplant sends its owner after a
// week without water. A single line, at most 20 words, no set-up, no stage
// directions — just what appears on the owner's phone.
//
// The angle: after seven dry days the plant stops begging and files for
// divorce from its pot, taking custody of the sunlight. Dry, deadpan, and
// the strongest word ("sunlight") lands last. The thirst is the joke's
// engine: seven days dry is what makes a houseplant reach for a lawyer.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line. 17 words, 89 characters — inside the gate (1–140 chars,
// 1–20 words) and the same on every run.
const ENTRY =
  "Seven days without water: I am filing for divorce from this pot, taking custody of the sunlight.";

// Output folder: MAKEFUN_OUTPUT_DIR when set (the grader sets it), else a
// local "output" folder. The folder is created if missing; nothing is ever
// deleted from it.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
mkdirSync(outputDir, { recursive: true });

// Write exactly the line, UTF-8, with no trailing newline.
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");

// Report the line and its word count.
const wordCount = ENTRY.split(/\s+/).filter(Boolean).length;
console.log(ENTRY);
console.log(`words: ${wordCount}`);
