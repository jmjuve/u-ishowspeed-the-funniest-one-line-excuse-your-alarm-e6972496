// Playing Dead at Seven
// One line, in the alarm clock's own voice, for the make.fun bounty:
// "The Funniest One-Line Excuse Your Alarm Clock Gave for Not Waking You"
//
// The joke is built from the clock's daily evidence: it rings at 7,
// gets launched across the room, and hears that called "hitting snooze".
// Silence, this morning, was not a malfunction. It was self-defense.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse: string =
  "I wasn't broken, I was playing dead — ring at 7, get launched across " +
  "the room, hear you call it hitting snooze; even a clock learns self-defense.";

// Gate guardrails, checked before anything is written: exactly one line,
// English plain text, comfortably inside the 200-character cap.
function assertGateReady(line: string): void {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if ([...line].length > 200) {
    throw new Error(`entry is ${[...line].length} characters; cap is 200`);
  }
}

function main(): void {
  assertGateReady(excuse);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const entryPath = join(outputDir, "entry.txt");
  writeFileSync(entryPath, excuse, "utf8");
  chmodSync(entryPath, 0o644);
  console.log(excuse);
}

main();
