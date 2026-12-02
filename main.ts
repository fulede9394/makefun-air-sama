// Entry for "Apakah semua air sama?" — one line in Indonesian answering
// whether all water is the same, and why. Gate: 1-140 UTF-8 chars,
// single line, written to /output/entry.txt (no trailing newline).
// Note: the answer stays in Bahasa Indonesia — the judge brief is in Indonesian.
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

interface EntrySpec {
  text: string;
  maxChars: number;
  target: string;
}

const spec: EntrySpec = {
  text: "Tidak — air hujan gratis, air mineral Rp3 ribu, air matamu tak ternilai: sama-sama H₂O, beda nasib.",
  maxChars: 140,
  target: "/output/entry.txt",
};

function validate(entry: EntrySpec): void {
  const chars = [...entry.text];
  if (chars.length < 1 || chars.length > entry.maxChars) {
    throw new Error(`entry must be 1-${entry.maxChars} chars, got ${chars.length}`);
  }
  if (entry.text.includes("\n") || entry.text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (entry.text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

async function emitEntry(entry: EntrySpec): Promise<void> {
  validate(entry);
  await mkdir(dirname(entry.target), { recursive: true });
  await writeFile(join(entry.target), entry.text, "utf8");
}

await emitEntry(spec);
