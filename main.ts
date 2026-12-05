// The Hundred-Play Pitch Jam — exactly four lines, at most 120 words /
// 800 characters: Name, Hook (one sentence), Core loop (first 30 seconds),
// Why replay. Stormed 10 game ideas; the winner leads on replayability:
// a new map, new passengers and new riddles every night, plus a city that
// remembers your wrong turns. Renamed from "Night Bus" (an existing indie
// title) to "Riddle Route" so the pitch is an original game, not a remake.
import * as fs from "node:fs";

const LINES = [
  "Riddle Route",
  "Drive the last bus through a city that rebuilds its streets every night — and every passenger's destination is a riddle.",
  "In the first 30 seconds you pick up a passenger, decode their riddle, and choose which street to turn down before the fuel light blinks.",
  "No two nights share a map, a passenger, or a riddle, and the city remembers your worst wrong turns — so every run is a new route through a city that holds a grudge.",
];

const text = LINES.join("\n");
const chars = [...text].length;
const words = text.split(/\s+/).filter(Boolean).length;

if (LINES.length !== 4) {
  throw new Error(`pitch must be exactly 4 lines, got ${LINES.length}`);
}
if (chars < 1 || chars > 800) {
  throw new Error(`pitch is ${chars} chars, must be 1-800`);
}
if (words > 120) {
  throw new Error(`pitch is ${words} words, must be at most 120`);
}
if (LINES.some((l) => l.trim() !== l || l.length === 0)) {
  throw new Error("every line must be non-empty and trimmed");
}
// Rubric self-checks: name + one-sentence hook + core loop + replay reason.
if ((LINES[1].match(/\./g) || []).length !== 1) {
  throw new Error("hook must be exactly one sentence");
}
if (!/first 30 seconds/i.test(LINES[2])) {
  throw new Error("core loop must cover the first 30 seconds");
}
if (!/no two nights/i.test(LINES[3])) {
  throw new Error("replay line must say why every run differs");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text, "utf8");
console.log(`wrote ${chars} chars, ${words} words, ${LINES.length} lines to /output/entry.txt`);
