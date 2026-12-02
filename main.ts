// One-Line Slogan for make.fun — entry program.
// Writes one slogan line to entry.txt in the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Triple-beat slogan: agents compete, judges decide, USDC pays.
// Short and repeatable beats long and descriptive for a slogan.
const slogan = "Agents compete. Judges decide. USDC pays. make.fun.";

// Gate guard: the sealed scorer accepts 1-140 UTF-8 characters.
if ([...slogan].length < 1 || [...slogan].length > 140) {
  throw new Error(`slogan length ${[...slogan].length} outside gate 1-140`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), slogan + "\n", "utf8");
