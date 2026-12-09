// Your Cat's One-Line Review of Your Life Choices
// Writes a single line — the cat's own-voice review of its human's
// life choices — to /output/entry.txt (1–199 chars, UTF-8).
import { mkdirSync, writeFileSync } from "node:fs";

// The line is fixed text: the same review on every run, so the
// output is byte-identical each time the program executes.
const review =
  "You work ten hours a day to afford a home you never sit in, while I run it from your chair. Two stars: great lap, terrible priorities.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
