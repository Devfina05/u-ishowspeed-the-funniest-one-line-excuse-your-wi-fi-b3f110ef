import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entryLine =
  "I didn't drop you, I blinked orange and quit: 47 devices were begging for bandwidth while the neighbour's microwave screamed on my channel, and soup won.";

function writeEntry(outputPath: string): void {
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, entryLine + "\n", "utf8");
}

const outputPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
writeEntry(outputPath);
