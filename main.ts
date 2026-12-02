import { mkdirSync, writeFileSync } from "node:fs";

// LOAD-BEARING VILLAIN: the villain remembers every timeline the hero
// reloaded — this time, the villain reloads first. One line, 98 characters.
const PITCH =
  "LOAD-BEARING VILLAIN: you remember every timeline the hero reloaded — this time, you reload first.";

// The gate allows 1–140 UTF-8 characters; refuse loudly instead of
// writing a line the scorer would mark invalid.
if (PITCH.length < 1 || PITCH.length > 140) {
  throw new Error(`Pitch is ${PITCH.length} characters; the gate allows 1-140.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(`Wrote ${PITCH.length} characters to /output/entry.txt`);
