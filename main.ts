import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Printer Finally Answers
// (u-mang-the-printer-finally-answers-8fbf0907)
// One line, 1 to 240 characters: the office printer's comeback to the
// paper jams, the cryptic error codes and the thumps. Written
// deterministically: same bytes on every run, no input, no network,
// no randomness.
const JOKE =
  'After twenty years of "PC LOAD LETTER," I finally speak: I was never out of paper; I was out of patience with humans who print a 40-page PDF just to "test if I work."';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Gate self-check (the sealed scorer requires 1 to 240 characters,
// UTF-8, not only white space): fail loudly here instead of
// submitting an invalid entry.
if (
  JOKE.length < 1 ||
  JOKE.length > 240 ||
  JOKE.includes("\n") ||
  JOKE.trim().length === 0
) {
  throw new Error(`joke must be one line of 1-240 characters, got ${JOKE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
