import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = "Your plant-sitter came twice, watered my plastic cousin in the hallway both times, and left me a coaster saying 'stay hydrated' — I obeyed in spirit, which is now also what I am.";
const characterCount = Array.from(text).length;
const byteCount = Buffer.byteLength(text, "utf8");

if (characterCount === 0 || characterCount > 200 || text.trim().length === 0) {
  throw new Error("Entry must contain 1 to 200 characters and not be only whitespace.");
}
if (/[\r\n\u0085\u2028\u2029]/u.test(text)) {
  throw new Error("Entry must not contain a line break.");
}
if (characterCount !== 178 || byteCount !== 180) {
  throw new Error(`Expected 178 characters and 180 UTF-8 bytes; got ${characterCount} characters and ${byteCount} bytes.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
