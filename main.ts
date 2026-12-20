// "Next to the Unopened Mail" — one line from a houseplant that has
// quietly given up (Node 22, standard library only). The program writes
// the single line to entry.txt in the output directory, after checking
// it against the gate: 1 to 160 characters, one line, UTF-8.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The plant used to lean toward the light like every hopeful houseplant.
// Now it has stopped auditioning for the sun and settled beside the
// other thing in the home that nobody opens, reads, or deals with.
const LINE =
  "I've stopped leaning toward the light — if the sun wants me, it can find me here, next to the unopened mail.";

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`line is ${LINE.length} characters, outside the 1..160 gate`);
}
if (LINE.includes('\n') || LINE.trim() !== LINE) {
  throw new Error('line must be a single line with no padding');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(
  `wrote ${join(outDir, 'entry.txt')} (${LINE.length} characters) — no longer leaning`,
);
