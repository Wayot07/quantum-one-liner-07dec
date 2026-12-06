// Quantum One-Liner Sprint — u-adzinsyariif-quantum-one-liner-sprint-fbe18676
// Writes exactly one line (1-280 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: fixed string, no randomness, no network, no date.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I have a photographic memory \u2014 but every time I show someone the photo, it changes.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
