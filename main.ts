// One Funny Line — entry program.
//
// Writes a single funny line to /output/entry.txt.
//
// The line was chosen from six original candidates, judged against the
// published judge brief (setup + payoff first, then surprise, freshness,
// economy, and how it sounds read aloud):
//
//   1. "I asked the AI to write my will. It left everything to the cloud."
//      -> CHOSEN. Setup: asking an AI to write a will. Payoff: "the cloud"
//      lands twice at once — cloud storage and the afterlife. Short,
//      fresh angle, every word earns its place, reads well aloud.
//   2. "My plants died, so I bought plastic ones. Now I water them out of guilt."
//      Good image, but the payoff is a gentle observation, not a twist.
//   3. "I tried to meditate, but my thoughts filed a noise complaint against each other."
//      Funny image, but runs long and the joke explains itself a little.
//   4. "My GPS rerouted me through my ex's street, so now I suspect even satellites want drama."
//      Decent twist, but "my ex" is a familiar format and it is wordy.
//   5. "My bank called to say my account was overdrawn, then offered me a loan to celebrate."
//      Solid setup/payoff, but the bank-being-absurd angle is well worn.
//   6. "I told my therapist I talk to my plants. She said that's fine. My plants disagreed."
//      Three-beat structure works, but talking-to-plants is a stock setup.
//
// The chosen line is 65 characters: well inside the gate of 1 to 200
// characters, a single line, UTF-8, and not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry: one original funny line.
const LINE =
  "I asked the AI to write my will. It left everything to the cloud.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space, and a single line.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

function validate(line: string): void {
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `Entry must be ${MIN_CHARS} to ${MAX_CHARS} characters, ` +
        `got ${line.length}.`,
    );
  }

  if (line.trim().length === 0) {
    throw new Error("Entry must not be only white space.");
  }

  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
}

function main(): void {
  validate(LINE);

  const outPath = "/output/entry.txt";
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, LINE, "utf8");

  console.log(`Wrote ${LINE.length} characters to ${outPath}:`);
  console.log(LINE);
}

main();
