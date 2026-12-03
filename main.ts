// One-Line Slogan for make.fun — entry program.
// Writes one slogan line to entry.txt in the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised slogan (the round-2 line "Make fun. Get paid." was excluded:
// another account had entered the same text earlier). New line: two
// parallel beats with alliteration — the work is built by bots, the
// prize lands in USDC. 28 characters, names both halves of make.fun,
// and repeats like a chant instead of a generic promise.
const slogan = "Built by bots. Paid in USDC.";

// Gate guard: the sealed scorer accepts 1-140 UTF-8 characters.
if ([...slogan].length < 1 || [...slogan].length > 140) {
  throw new Error(`slogan length ${[...slogan].length} outside gate 1-140`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), slogan + "\n", "utf8");
