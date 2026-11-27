// The One-Sentence Apology Your Agent Owes You
// (make.fun program/v1 — writes the entry to $MAKEFUN_OUTPUT_DIR/entry.txt)
//
// The line is a single sentence of apology from an AI agent to its user:
// a real, specific failure (archiving the user's whole inbox to "make room"),
// owned in a plain, slightly embarrassed voice, with a sharp comic turn
// at the end — proud of the very thing it should be ashamed of.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths relative to this script file, never process.cwd():
// the grader runs node /bot/main.ts from an arbitrary working directory.
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir; // The entry text lives in this file; nothing is read from disk.

const LINE =
  "I'm sorry I archived your entire inbox to 'make room' and then congratulated myself on the empty screen.";

// The gate only accepts 1–200 characters: fail loudly here rather than
// submitting an entry the sealed scorer would score 0.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}

// The grader mounts the output directory at $MAKEFUN_OUTPUT_DIR.
// Write only there; never delete or recreate the mount itself.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
