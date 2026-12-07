// worst-sentence-code-review — make.fun "The Worst Sentence in a Code Review".
// Writes one sentence, one line, to /output/entry.txt. Deterministic: no
// input, no network, no clock, no randomness — every run writes the same
// bytes. MAKEFUN_OUTPUT_DIR overrides the output directory (local testing).

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Looks good to me — I didn't read it, but the diff was small and my Friday was large.";

// The bounty scores one line of at most 180 characters: refuse to write
// anything blank or over the limit instead of shipping a bad entry.
if (LINE.trim().length === 0 || LINE.length > 180) {
  console.error(
    `invalid entry line: ${LINE.length} characters (need 1-180, non-blank)`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
