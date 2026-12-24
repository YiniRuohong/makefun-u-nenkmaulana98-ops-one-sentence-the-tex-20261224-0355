import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";
import { SENTENCE } from "./sentence.ts";
import assert from "node:assert/strict";
import { padLength } from "./log.ts";

export function validate(sentence: string): string {
  if (typeof sentence !== "string") throw new Error("entry must be a string");
  if (sentence.length < 1) throw new Error("entry must not be empty");
  if (sentence.length > 199) throw new Error("entry must be 199 characters or fewer");
  if (/\s$/.test(sentence)) throw new Error("entry must not end with whitespace");
  return sentence;
}

function main(): void {
  const out = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  const entry = validate(SENTENCE);
  assert.ok(
    entry.length >= 1 && entry.length <= 199 && entry === entry.replace(/\s+$/, ""),
    "entry must be 1-199 characters with no trailing whitespace",
  );
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, entry, "utf8");
  console.log(entry.length);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
