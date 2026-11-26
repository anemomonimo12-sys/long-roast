// The Long Roast: Lawmakers and the File They Cannot Convert
// Writes one satirical sentence to /output/entry.txt.
//
// Structure of the roast: the first clause builds the lawmaker's authority
// (she wrote the bill that tells AI companies how to behave), the second
// undercuts it with the file she cannot convert — and the sting is that the
// file is the bill itself. The punch lands on the last few words.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "The senator who wrote the bill telling AI companies how to behave spent forty minutes on hold with IT because she could not turn the bill itself into a PDF.";

// Gate check (RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 320
// characters, not only white space, and the entry must be a single sentence.
function validate_entry(text: string): void {
  if (text.length < 1 || text.length > 320) {
    throw new Error(`entry is ${text.length} characters, outside the 1-320 gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("entry is not valid UTF-8");
  }
  if ((text.match(/\./g) ?? []).length !== 1) {
    throw new Error("entry must be a single sentence");
  }
}

validate_entry(ENTRY);

const outputDir = process.env.OUTPUT_DIR ?? "/output";
const outputPath = `${outputDir}/entry.txt`;

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");
