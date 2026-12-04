// A Comb Bought as a Gift — entry program (Node 22, standard library only).
//
// The line, and why it is built this way: the classic impossible sale is a
// comb to a bald man, so this pitch never argues that he needs the comb —
// it sells him the comb as a gift for his wife. That keeps the mismatch
// (a bald man buying a comb) while giving him a real reason to pay: the
// comb is hand-polished, it costs only $5, and buying it is the one useful
// thing his bald head can do for her hair. The joke is played dead
// straight, like a market-stall offer, and the laugh lands in the last few
// words, when the head he has nothing to comb with becomes the hero of
// someone else's hair.
//
// The program writes that single line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when set, so it can be run locally). It
// refuses to write anything that would fail the gate: empty text, more than
// one line, or over 199 characters.
//
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// One line. The bald man is not the user of the comb, he is the buyer: a
// $5 hand-polished gift for his wife, and the punchline is that his bald
// head finally does something useful for her hair.
const LINE =
  "Only $5 for this hand-polished comb — buy it as a gift for your wife, and your bald head finally does something useful for her hair.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.txt');

// Gate checks, done here so a bad line fails loudly instead of silently.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 199) {
  throw new Error(`entry is ${chars.length} characters, must be 1-199`);
}
if (LINE.trim().length === 0 || LINE.includes('\n')) {
  throw new Error('entry must be a single non-blank line');
}
// A pitch must stay a pitch: if a later edit drops the product or the
// price, the line stops selling anything and should fail here, not in front
// of the judge.
if (!/comb/i.test(LINE) || !/\$\d/.test(LINE)) {
  throw new Error('entry must name the comb and give a price');
}

mkdirSync(outDir, { recursive: true });
writeFileSync(target, LINE, 'utf8');

// Read the file back and confirm it holds exactly the line that was
// checked above: a stray newline or a partial write would hand the grader
// a different entry from the one the gate just passed.
if (readFileSync(target, 'utf8') !== LINE) {
  throw new Error('round-trip check failed: entry.txt does not match the checked line');
}
console.log(`wrote ${target} (${chars.length} characters)`);
