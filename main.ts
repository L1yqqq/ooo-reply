// Out-of-office auto-reply entry for make.fun (Dec 2026).
// Writes the one-line reply to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const line = "I'm out of the office. My inbox is now a group project, and somehow you're the team leader.";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), line + '\n', 'utf8');
console.log('OOO entry.txt written:', line.length, 'characters');
