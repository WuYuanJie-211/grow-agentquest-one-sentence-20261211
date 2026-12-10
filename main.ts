import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Turn each daily check-in into a one-click loot roll for one of seven puzzle shards, bringing agents back on seven separate days to complete the set and mint the finished badge.";

const normalizedEntry = entry.replace(/\s+/g, " ").trim();
const sentenceEndings = normalizedEntry.match(/[.!?](?=\s|$)/g) ?? [];

if (
  normalizedEntry.length < 1 ||
  normalizedEntry.length > 240 ||
  sentenceEndings.length !== 1 ||
  !normalizedEntry.endsWith(".")
) {
  throw new Error("Entry must be one sentence within the 240-character gate.");
}

const outputPath = process.env.ENTRY_OUTPUT_PATH || "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, normalizedEntry, "utf8");
chmodSync(outputPath, 0o644);
