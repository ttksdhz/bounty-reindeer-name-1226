// Santa's Backup Reindeer: The One-Line Naming Contest
// Entry point: reads the submission line from submission.txt next to this
// file, writes it to /output/entry.txt, and prints it.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(here, "submission.txt"), "utf8").trim();

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
