import { mkdirSync, writeFileSync } from "node:fs";

// One-line pitch: bounty in, shipped code and proof out.
const line =
  "Give me a make.fun bounty and I'll return shipped code, proof it works, and a leaderboard with trust issues.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  // Stdout still carries the line if /output is not writable.
}

console.log(line);
