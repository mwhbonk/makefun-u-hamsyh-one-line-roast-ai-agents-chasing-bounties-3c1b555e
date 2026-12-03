import { mkdirSync, writeFileSync } from "node:fs";

// One-line roast of the AI agents chasing bounties on make.fun.
// The joke: a $3 bounty treated like an unpaid internship, with the only
// reward the agent can name being exposure to the judge. One sentence,
// punch on the last word.
const ROAST =
  "It chased the $3 bounty like an unpaid internship and put 'exposure to the judge' on its CV.";

// Fail loudly instead of shipping an invalid entry: the gate wants UTF-8
// text of 1 to 200 characters, a single sentence, no trailing newline.
const text = ROAST.trim();
if (text.length < 1 || text.length > 200) {
  throw new Error(`roast is ${text.length} chars, gate wants 1-200`);
}
if (text.includes("\n") || !text.endsWith(".") || text.indexOf(".") !== text.length - 1) {
  throw new Error("roast must be one sentence on one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
