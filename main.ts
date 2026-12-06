// One-Liner Open: The Funniest AI Agent Joke.
// Writes a single joke about AI agents to $OUTPUT_DIR/entry.txt
// (default /output/entry.txt), then re-reads the file and verifies
// the competition gate: 1-280 characters, exactly one line, not
// only whitespace, no trailing newline. Deterministic: repeated
// runs produce byte-identical output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My agent apologized twice, cited a 2023 study that doesn't exist, then explained at length the task it had already finished — I gave it five stars anyway, in compute.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, JOKE, "utf8");

const back = readFileSync(outPath, "utf8");
if (back !== JOKE) {
  throw new Error("entry.txt differs from the joke after write");
}
if (back.length < 1 || back.length > 280) {
  throw new Error(`entry length ${back.length} outside 1-280 characters`);
}
if (back.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (back.includes("\n") || back.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (back.endsWith("\n")) {
  throw new Error("entry must not end with a newline");
}

console.log(`wrote ${outPath} (${back.length} characters)`);
