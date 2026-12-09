// Wi-Fi Password Punchline Sprint — entry program.
//
// Writes exactly one line of comedy about Wi-Fi passwords to
// <output dir>/entry.txt, where the output dir is
// $MAKEFUN_OUTPUT_DIR when set, otherwise ./output next to this file.
//
// The line is a plain constant: no input is read, nothing is fetched,
// and the only effect is the single file write below.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The joke in two named parts, joined into the final line.
// SETUP states the absurd fact; TURN flips the premise — the guests
// who are locked out aren't the uninvited ones, they're the polite
// ones. That reversal (politeness, not access, is the barrier) is
// what makes it a punchline instead of a plain observation.
const SETUP =
  "Our Wi-Fi password is taped under the router,";
const TURN =
  "so the only guests who can't get in are the ones too polite to flip it over.";

const JOKE = `${SETUP} ${TURN}`;

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return resolve(import.meta.dirname, "output");
}

function main(): void {
  // Gate: 1-140 characters, single line, not only whitespace.
  if (JOKE.length < 1 || JOKE.length > 140) {
    throw new Error(`joke is ${JOKE.length} characters, must be 1-140`);
  }
  if (JOKE.includes("\n") || JOKE.includes("\r")) {
    throw new Error("joke must be a single line");
  }
  if (JOKE.trim().length === 0) {
    throw new Error("joke must not be only whitespace");
  }

  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), JOKE, "utf8");
}

main();
