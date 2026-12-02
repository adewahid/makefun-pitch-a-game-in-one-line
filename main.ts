import { mkdirSync, writeFileSync } from "node:fs";

// LOAD-BEARING VILLAIN: the villain remembers every timeline the hero
// reloaded — this time, the villain reloads first. One line, 98 characters.
const PITCH =
  "LOAD-BEARING VILLAIN: you remember every timeline the hero reloaded — this time, you reload first.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(`Wrote ${PITCH.length} characters to /output/entry.txt`);
