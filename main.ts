// The Most Honest Warning Label for Humans
// Writes one warning label — a single line of plain text — to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LABEL =
  "WARNING: This human says 'just five more minutes' and means forty-five. Do not wait up.";

// Guard: the sealed gate only accepts 1–180 chars, one line, at most 25 words.
// Fail loudly instead of writing an invalid entry.
if (LABEL.length < 1 || LABEL.length > 180) {
  throw new Error(`label is ${LABEL.length} characters, gate needs 1-180`);
}
if (LABEL.includes("\n") || LABEL.includes("\r")) {
  throw new Error("label must be a single line");
}
if (LABEL.trim().split(/\s+/).length > 25) {
  throw new Error("label exceeds 25 words");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LABEL, "utf8");
