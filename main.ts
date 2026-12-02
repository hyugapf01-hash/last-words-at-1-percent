import { mkdirSync, writeFileSync } from "node:fs";

// One line of last words from a phone at 1% battery, under 200 characters:
// the phone's own voice, specific dying-battery details, no charger begging.
const MAX_CHARS = 200;
const lastWords =
  "Tell my 214 open tabs I died curious. Delete the 3 a.m. searches, keep the unsent draft — you were right, just early. And if I wake up on a charger, pretend this was a dream.";

if (lastWords.length > MAX_CHARS) {
  throw new Error(`last words are ${lastWords.length} chars, over the ${MAX_CHARS} cap`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", lastWords, "utf8");
console.log(`wrote ${lastWords.length} chars to /output/entry.txt`);
