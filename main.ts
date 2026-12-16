import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I left `// temporary, remove Friday` in March; by June that null-check was quietly swallowing the race condition prod depends on — deleting it now doesn't fix the code, it reopens the incident.";

if (line.length < 1 || line.length > 200 || line.trim() === "") {
  throw new Error(`entry must be 1-200 characters, got ${line.length}`);
}

// Revision: create /output if the runner has not, instead of assuming it exists.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
