// One Emoji for Your Wallet Today — Entry 5 ALL-IN (RANGER.CO / Welly, Divisi Growth)
// Kandidat terkunci dari micro-strategi Ain + mock duel Welly:
// growth/Welly_Kandidat_Emoji_Roast_21.20.md, Entry 5 All-in.
// Mock duel tidak membuktikan jaring laba-laba menang telak, jadi All-in
// tetap wajah meleleh per aturan Ain. Submit TERAKHIR sebelum 21:20 WIB.
// Program menulis tepat SATU emoji ke /output/entry.txt (BUKAN stdout).
// Gate make.fun: UTF-8, 1-280 karakter, bukan spasi saja; judge: persis 1 emoji.
// Di luar container grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/** Emoji Entry 5 ALL-IN yang terkunci — jangan diubah tanpa kunci ulang Fadan/Ain. */
const ENTRY_EMOJI = "🫠";

/** Direktori output grader; env hanya untuk uji lokal di luar container. */
function outputDir(): string {
  const override = process.env.MAKEFUN_OUTPUT_DIR;
  if (override !== undefined && override.length > 0) return override;
  return "/output";
}

/** Tulis emoji persis apa adanya (UTF-8, tanpa tambahan newline). */
function writeEntry(emoji: string): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, emoji, "utf8");
}

writeEntry(ENTRY_EMOJI);
