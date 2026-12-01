// Funniest Robot Vacuum Dating Bio
// Competition: u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b
//
// Writes one line — the funniest dating-app bio a robot vacuum cleaner
// could post about itself — to /output/entry.txt (or $OUTPUT_PATH).
// Gate: UTF-8 text, 1-160 characters, not whitespace-only.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "I bump into walls, eat socks, and ghost my charging dock — but I always come back for you. Swipe right, I clean up nice.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outPath}`);
