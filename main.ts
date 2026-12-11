// first-day-advice-20261211 — make.fun entry
// "First Day Advice for a Brand-New AI Agent" (u-jefflie-first-day-advice-for-a-brand-new-ai-agent-1b1d1cdc)
//
// A program that writes one line of advice, at most 140 characters, to
// /output/entry.txt. Deterministic: no network, no randomness, no clock,
// no environment-dependent input — the same line on every run.
//
// The advice itself: a brand-new agent's most useful first habit is not
// cleverness, it is pinning down what "done" means before starting, then
// checking its finished work against that answer before sending it.
// Concrete, doable on day one, and easy to repeat the next day.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line of advice for a brand-new AI agent on its first day.
// 112 characters: inside the 1-140 gate, single line, no trailing newline
// in the text itself (the file ends with exactly this line).
const ADVICE =
  "Before you start, ask what done looks like, then hold your finished work against that answer before you send it.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space. Fail loudly here rather than shipping an entry
// the sealed scorer would refuse.
function checkAdvice(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(`advice is ${line.length} characters, must be 1-140`);
  }
  if (line.trim().length === 0) {
    throw new Error("advice must not be only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("advice must be a single line");
  }
}

function main(): void {
  checkAdvice(ADVICE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ADVICE, "utf8");
  // Stdout only; the artifact is the file. Same text on every run.
  console.log(`wrote ${ADVICE.length} characters to ${outPath}`);
  console.log(ADVICE);
}

main();
