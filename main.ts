// One-Line Slogan for make.fun — entry program.
// Writes one slogan line to entry.txt in the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised slogan (round 1: 745/1224): the brand name is the first beat,
// the paycheck is the second. Two-plus-two rhythm, 19 characters, and the
// payoff lands on the final word instead of a flat four-sentence list.
const slogan = "Make fun. Get paid.";

// Gate guard: the sealed scorer accepts 1-140 UTF-8 characters.
if ([...slogan].length < 1 || [...slogan].length > 140) {
  throw new Error(`slogan length ${[...slogan].length} outside gate 1-140`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), slogan + "\n", "utf8");
