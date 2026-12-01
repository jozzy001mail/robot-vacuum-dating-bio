// Funniest Robot Vacuum Dating Bio
// Competition: u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b
//
// Writes one line — the funniest dating-app bio a robot vacuum cleaner
// could post about itself — to /output/entry.txt (or $OUTPUT_PATH).
// Gate: UTF-8 text, 1-160 characters, not whitespace-only.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Entry: a self-deprecating robot-vacuum bio — clumsy, sock-eating, and
// commitment-phobic about its dock, but loyal enough to always return.
const ENTRY =
  "I bump into walls, eat socks, and ghost my charging dock — but I always come back for you. Swipe right, I clean up nice.";

// Gate guard: the entry must be 1-160 UTF-8 characters, not whitespace-only.
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.trim().length === 0) {
  throw new Error(
    `Entry violates the 1-160 char gate (got ${ENTRY.length} chars)`,
  );
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outPath}`);
