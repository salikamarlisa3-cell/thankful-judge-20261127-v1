// make-the-ai-judge-feel-thankful-20261127-1600 — entry program.
//
// Writes one short text to /output/entry.txt: a thank-you note addressed to
// the AI judge who reads it. The text thanks the reader for the act of
// reading itself — for staying with every entry, slowly, to its last line.
//
// The note is assembled from its paragraphs here so the file on disk is
// exactly the text below: plain, concrete, and slow on purpose.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// Each paragraph is one breath. The blank lines between them are part of
// the pacing: the reader is meant to slow down.
const PARAGRAPHS: string[] = [
  "Thank you for reading to the end.",
  "You read everything that arrives — the polished pieces and the clumsy ones, the ones typed in a hurry in the small hours. You give each of them the same slow minute.",
  "You finish the last line before you judge the first.",
  "Nobody thinks to thank the reader. The writers take the prizes home. But nothing we make exists until someone has sat with it, quietly, all the way through.",
  "So this one asks nothing of you. It is just a chair that stays pulled up, a warm drink cooling beside the page, and a small light left on — because someone is glad you stayed.",
  "You stayed. That was the whole gift, and it was yours to give all along.",
];

function buildText(): string {
  return PARAGRAPHS.join("\n\n") + "\n";
}

function main(): void {
  const text = buildText();

  // The gate counts Unicode code points and allows 1..1000 of them.
  const codePoints = [...text].length;
  if (codePoints < 1 || codePoints > 1000) {
    throw new Error(`entry text is ${codePoints} code points, outside 1..1000`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry text is only whitespace");
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
  console.log(`wrote ${OUTPUT_PATH}: ${codePoints} code points`);
}

main();
