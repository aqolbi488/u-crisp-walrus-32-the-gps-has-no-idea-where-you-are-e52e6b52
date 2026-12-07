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

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
