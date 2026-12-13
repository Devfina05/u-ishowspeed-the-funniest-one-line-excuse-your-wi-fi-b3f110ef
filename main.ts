import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entryLine =
  "I didn't drop you, I blinked orange and quit: 47 devices were begging for bandwidth while the neighbour's microwave screamed on my channel, and soup won.";

function writeEntry(outputPath: string): void {
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, entryLine + "\n", "utf8");
}

function verifyEntry(outputPath: string): void {
  const charCount = [...entryLine].length;
  if (charCount < 1 || charCount > 200) {
    throw new Error(`entry line must be 1-200 characters, got ${charCount}`);
  }
  if (entryLine.includes("\n") || entryLine.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  if (entryLine.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
  writeEntry(outputPath);
  const written = readFileSync(outputPath, "utf8");
  if (written !== entryLine + "\n") {
    throw new Error("written entry does not match the entry line");
  }
  const lines = written.replace(/\n$/, "").split("\n");
  if (lines.length !== 1) {
    throw new Error(`entry file must hold exactly one line, got ${lines.length}`);
  }
  console.log(`verify ok: 1 line, ${charCount} characters`);
}

const outputPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
if (process.argv.includes("--verify")) {
  verifyEntry(outputPath);
} else {
  writeEntry(outputPath);
}
