// Release Notes From Real Life.
// Writes one single-line changelog entry (<=160 chars) for an everyday
// habit: the "just one more episode" binge. Deadpan and filed in earnest,
// the classic release-notes two-beat — a Fix followed by a Known issue —
// with the punch landing in the last clause: the 2 a.m. warning you muted
// yourself and never restored.
//
// Run: node main.ts  (writes /output/entry.txt; override with
// MAKEFUN_OUTPUT_DIR for a local run)
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY =
  "Fixed: 'just one more episode' now correctly rounds up to four. Known issue: the 2 a.m. 'I have work tomorrow' warning was muted in v1.3 and never restored.";

if ([...ENTRY].length > 160) throw new Error('entry over 160 characters');
if (!ENTRY.trim()) throw new Error('entry is empty');

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, 'entry.txt'), ENTRY, 'utf8');
console.log(ENTRY);
