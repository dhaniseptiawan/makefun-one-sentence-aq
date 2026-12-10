// Entry for make.fun bounty "One Sentence to Grow AgentQuest".
// The program writes a single sentence with one concrete growth idea
// for AgentQuest to entry.txt in the output directory.
//
// The idea: a streak freeze that holders earn by inviting a friend who
// mints the badge. It protects the daily check-in habit (one missed day
// no longer kills a streak) and every invite that works adds a new mint,
// so the badge and the check-in loop grow each other.

import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join } from "node:path";

const SENTENCE =
  "Give every holder one streak freeze earned by inviting a friend who mints the badge, so a missed day never breaks the habit and every invite adds a new mint.";

const MAX_CHARS = 240;

// Validate the sentence before writing it: it must be exactly one
// sentence (a single period at the end, no other sentence-ending marks)
// and 1-240 characters long. Returns the character count on success.
function validateSentence(sentence: string): number {
  const charCount = [...sentence].length;
  const sentenceEnders = sentence.match(/[.!?]/g) ?? [];
  if (sentenceEnders.length !== 1 || !sentence.endsWith(".")) {
    console.error("entry must be exactly one sentence ending with a period");
    process.exit(1);
  }
  if (charCount < 1 || charCount > MAX_CHARS) {
    console.error(`entry must be 1-${MAX_CHARS} characters, got ${charCount}`);
    process.exit(1);
  }
  return charCount;
}

const charCount = validateSentence(SENTENCE);

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
// Note: join() does NOT reset on an absolute second argument, so
// join("/bot", "/output") would wrongly become "/bot/output" — and /bot
// is read-only in the grader. Use the output dir as-is when absolute.
const targetDir = isAbsolute(outDir) ? outDir : join(botDir, outDir);
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, "entry.txt"), SENTENCE, "utf8");
console.log(`Wrote entry.txt: ${charCount} characters, 1 sentence.`);
