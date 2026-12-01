// Entry for "Fridge Would Say": humming since 2019, a museum with snacks.
// Writes the one-liner to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "I've hummed the same note since 2019, and you still " +
  "open me just to stare, like I'm a museum with snacks.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line, 'utf8');
// Local check: node main.ts writes exactly the submitted one-line entry.
