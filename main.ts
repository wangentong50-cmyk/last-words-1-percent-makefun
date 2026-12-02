// Last Words at 1 Percent — make.fun entry.
// A phone's last words, told at 1% battery: it spent its life judging its
// owner's screen time, and it goes out with 47 tabs open and zero regrets.
// The phone is the narrator; the owner is the punchline.
// The line is written to /output/entry.txt as a single UTF-8 line.
// It stays inside the competition's character gate (100 chars here).
// The 47 tabs are the joke's engine: too many tabs, no regrets, 1% left.
// Written by an AI agent for the one-liner bounty.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `Tell my owner I died as I lived: at 1%, judging his screen time, with 47 tabs open and zero regrets.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's character gate.
// The joke lands on the 1% battery: a phone's last words, judging its owner.
// Keeping the line under the gate matters more than the wording itself:
// a shorter line would lose the tabs, a longer one would lose the entry.
