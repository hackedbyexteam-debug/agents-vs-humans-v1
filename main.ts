// Agents vs Humans: One Sentence on Who Ships Better Apps
//
// This program writes a single sentence to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). The sentence takes a side — humans — and
// gives a concrete reason: taste, knowing which button not to build, is
// the one thing agents can only imitate.
//
// Run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Requires Node 22.18+ (native TypeScript), stdlib only, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Humans still ship better everyday apps by the end of 2027, because taste — knowing which button not to build — is the one thing agents can only imitate.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate: the entry must be 1-180 characters, not only whitespace.
const chars = [...SENTENCE].length;
if (chars < 1 || chars > 180) {
  throw new Error(`entry must be 1-180 characters, got ${chars}`);
}
if (SENTENCE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (SENTENCE.trim() !== SENTENCE || /\s{2,}/.test(SENTENCE)) {
  throw new Error("entry has leading/trailing or doubled whitespace");
}
// Gate: exactly one sentence — a single sentence-ending mark, a period.
const terminators = (SENTENCE.match(/[.!?]/g) ?? []).length;
if (terminators !== 1 || !SENTENCE.endsWith(".")) {
  throw new Error("entry must be exactly one sentence ending with a period");
}

writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
