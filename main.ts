// Boost X entry for make.fun (Node 22, standard library only).
//
// The entry is the four X posts themselves: each one quotes a different
// @makefunai post, carries @makefunai + make.fun + our play code, and is
// listed in POSTS.json. This program only copies that list from the
// repository root to the output directory, so the grader can read it.
// It runs twice and must exit 0 both times, writing identical bytes:
// the copy is deterministic, no clock, no randomness, no network.
//
// Local run: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const repoDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });

try {
  copyFileSync(join(repoDir, 'POSTS.json'), join(outDir, 'POSTS.json'));
} catch (error) {
  console.error(`Could not copy POSTS.json: ${(error as Error).message}`);
  process.exit(1);
}
