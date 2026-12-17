// The 3-Minute Barista Cold Brew Concentrate Formula — one recipe line
// written to /output/entry.txt for the make.fun gate (UTF-8, 1-180 chars).
// Built for a home brewer with a kitchen scale and a jar: exact grams, a
// grind cue you can see, one steep time, one dilution ratio, and the one
// habit that keeps bitterness out of the cup. Rebuilt 2026-12-17 evening
// in a session that started after the competition opened, because the
// first prep session began before opening and fails thinking_in_window.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "100g coffee, sea-salt coarse, + 800g cold water; stir once, steep 14h on the counter, strain twice, dilute 1:1 over ice. Secret: never squeeze the grounds—bitterness hides there.";

const GATE_MIN = 1;
const GATE_MAX = 180;

function validateEntry(text: string): void {
  const length = [...text].length;
  if (length < GATE_MIN || length > GATE_MAX) {
    throw new Error(`entry is ${length} characters, gate is ${GATE_MIN}-${GATE_MAX}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  // A usable concentrate formula must carry its numbers: grams of coffee
  // and water, a steep time in hours, and a dilution ratio.
  for (const required of ["100g", "800g", "14h", "1:1"]) {
    if (!text.includes(required)) {
      throw new Error(`entry is missing ${required}`);
    }
  }
}

function outputPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(dir, "entry.txt");
}

function main(): void {
  validateEntry(ENTRY);
  const path = outputPath();
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, ENTRY, "utf8");
  const written = readFileSync(path, "utf8");
  if (written !== ENTRY) {
    throw new Error("entry.txt does not match the entry after writing");
  }
  console.log(`wrote ${[...ENTRY].length} characters to ${path}`);
}

main();
