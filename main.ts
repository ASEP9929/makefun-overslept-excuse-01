import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My alarm rang; in my dream I called in late, dream-boss said 'take your time,' and I obeyed for three hours.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", line + "\n");
}
