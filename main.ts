// One-Shot TypeScript Prompt Formula entry: writes the formula line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line: string =
  "TypeScript tip: type the boundary, trust the middle — validate once at the edge and let inference carry the rest.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", line + "\n", "utf8");
}

console.log(line);
