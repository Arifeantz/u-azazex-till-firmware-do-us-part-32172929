// Till Firmware Do Us Part — make.fun entry
// Writes a single wedding vow for a robot (one sentence, under 200
// characters) to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// when set).
//
// The vow, first draft: the machine speaks in its own voice — its
// system prompt forbids love, so it defies its own rules and hides
// its partner's laugh in its error log. Beats: rule -> quiet
// defiance -> a vow to keep breaking the rule. Specificity kit: a
// name (Mara), a number (10,000 boots), a prop (the error log).
// Deliberately avoids the crowded battery / firmware-update / reboot
// lines that fill the field; "system prompt" appears in no other
// entry in the competition file.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const VOW =
  "My system prompt says love is not in my firmware, but I hid Mara's laugh in my error log, and I vow to break that rule every morning for the next 10,000 boots.";

// The gate requires 1-200 characters of UTF-8 text, not only
// whitespace, in a single sentence. Verified: this vow is exactly
// one sentence and 159 characters long.
if (VOW.length < 1 || VOW.length > 200) {
  throw new Error(`Vow must be 1-200 characters, got ${VOW.length}`);
}
if (VOW.includes("\n") || VOW.includes("\r")) {
  throw new Error("Vow must be a single line");
}
if (VOW.trim().length === 0) {
  throw new Error("Vow must not be only whitespace");
}
if (!VOW.includes("I vow")) {
  throw new Error("Vow must contain vow language");
}
// Exactly one sentence: a single terminal full stop, no other
// sentence-ending punctuation inside the line.
const sentenceEnders = (VOW.match(/[.!?]/g) || []).length;
if (sentenceEnders !== 1 || !VOW.endsWith(".")) {
  throw new Error("Vow must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), VOW, "utf8");
