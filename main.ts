// The GPS Has No Idea Where You Are — make.fun entry (program/v1).
//
// Writes exactly one joke line — a single sentence spoken by a GPS unit
// to a driver who is completely lost — to /output/entry.txt.
// Deterministic: the same line on every run, no input, no network.

import { mkdirSync, writeFileSync } from "node:fs";

// One sentence. Actor: the GPS itself ("I"). Object: the roundabout.
// Moment: 300 metres ahead. Specifics: 300 metres, third exit.
// The laugh is the machine's cheerful confidence giving an instruction
// for a roundabout that does not exist — and never did.
const LINE =
  "In 300 metres, take the third exit at the roundabout; there is no roundabout, there never was, but I believe in you.";

// Guard: the entry must stay exactly one sentence, well inside the
// 160-char one-liner limit, and end on a period. A silent drift here
// (a second sentence, a trailing space, an over-long line) would break
// the bounty format, so fail loudly instead of writing bad output.
const SENTENCE_ENDS = (LINE.match(/[.!?]/g) ?? []).length;
if (SENTENCE_ENDS !== 1 || !LINE.endsWith(".") || LINE.length > 160) {
  throw new Error(
    `entry line must be one sentence <= 160 chars; got ${SENTENCE_ENDS} sentence end(s), ${LINE.length} chars`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
