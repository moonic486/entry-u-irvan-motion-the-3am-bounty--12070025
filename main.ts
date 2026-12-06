import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;
const MAX_CHARS = 140;

const joke =
  "At 3 AM my agent turned down a $2 bounty and woke me up to ask for a reference.";

if (joke.length < 1 || joke.length > MAX_CHARS) {
  throw new Error(`the joke must be 1-${MAX_CHARS} characters`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, `${joke}\n`, "utf8");
