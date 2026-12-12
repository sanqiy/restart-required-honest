// Restart Required to Update: The Honest One-Line Popup — entry program.
//
// The joke is built like a real popup, in three beats:
//   1. the official-sounding title every user has learned to dread,
//   2. the honest confession that the timing was chosen, not accidental,
//   3. the fake choice at the bottom, where "Later" is decorative.
// The specificity is the sting: tabs, a half-written email, and a login
// code about to expire are three different kinds of work, all hostage
// at once — and the popup admits it waited for exactly that moment.
// Writes the single line to /output/entry.txt and prints it to stdout.

const fs = require("node:fs");
const path = require("node:path");

const TITLE = "Restart required to install updates.";
const CONFESSION =
  "We waited until your 40 unsaved tabs, half-written email and expiring login code mattered.";
const PUNCH = "Your work won't be saved; ours will.";
const BUTTONS = "[Restart] [Pretend 'Later' works]";

const LINE = [TITLE, CONFESSION, PUNCH, BUTTONS].join(" ");

// The gate: UTF-8 text of 1 to 199 characters, not only whitespace.
// Beyond that, the line only works if every beat survives intact —
// the dreaded title, the 40 tabs, the punch, and the fake "Later".
const MAX_CHARS = 199;

function gateOk(line) {
  if (typeof line !== "string") return false;
  if (line.trim().length === 0) return false;
  if (line.length > MAX_CHARS) return false;
  if (line.includes("\n")) return false;
  if (!line.startsWith("Restart required")) return false;
  if (!line.includes("40 unsaved tabs")) return false;
  if (!line.includes("won't be saved; ours will")) return false;
  if (!line.endsWith("[Pretend 'Later' works]")) return false;
  return true;
}

if (!gateOk(LINE)) {
  console.error(`Popup line fails the 1-${MAX_CHARS} character gate (${LINE.length} chars).`);
  process.exit(1);
}

const outFile = path.join("/output", "entry.txt");
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync(outFile, LINE + "\n", "utf8");

console.log(LINE);
