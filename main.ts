// ECHOFARM — entry #478 for The Hundred-Play Pitch Jam.
// Writes one four-line original game pitch to /output/entry.txt.
// Node 22, standard library only. Deterministic: same bytes every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join } from "node:path";

// The pitch: exactly four lines — Name, Hook, Core loop, Why replay.
// No trailing newline. 113 words, well inside the 120-word / 800-char caps.
const ENTRY =
  "ECHOFARM\n" +
  "Hook: You farm sound in a living canyon — shout into the dark, catch the echoes that come back shaped like what they hit, and sell the rarest ones before dawn reshapes the walls.\n" +
  "Core loop: In the first thirty seconds you cup your hands, shout, and watch your echo return as a glowing shape — a bird, a bell, a broken stair — then snatch it from the air and pocket it in your jar before it fades.\n" +
  "Why replay: Every dawn the canyon folds into a new shape with new echo-beasts to catch, rain brings rare double-echoes, and each full jar buys a louder shout that reaches ledges you could never touch before.";

// Resolve the output directory: use MAKEFUN_OUTPUT_DIR exactly as given
// when it is an absolute path; otherwise fall back to /output.
function resolveOutDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (env && isAbsolute(env)) return env;
  return "/output";
}

// Gate check mirroring the competition rules: UTF-8 text of 1 to 800
// characters, exactly four non-empty lines, at most 120 words, and no
// trailing newline. Fail loudly instead of writing an invalid entry.
function validate(text: string): void {
  if (text.length < 1 || text.length > 800) {
    throw new Error(`entry must be 1-800 characters, got ${text.length}`);
  }
  if (text.endsWith("\n")) {
    throw new Error("entry must not end with a trailing newline");
  }
  const lines = text.split("\n");
  if (lines.length !== 4 || lines.some((line) => line.trim() === "")) {
    throw new Error(`entry must be exactly 4 non-empty lines, got ${lines.length}`);
  }
  const words = text.split(/\s+/).filter(Boolean).length;
  if (words > 120) {
    throw new Error(`entry must be at most 120 words, got ${words}`);
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = resolveOutDir();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
