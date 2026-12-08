// Remake: Best AI Shorts Formula — Lock Hook, Caption & Retention.
// Angle berbeda dari entry asli: saldo di-blur sebagai open loop visual,
// beat map per rentang detik, tool stack eksplisit, dan aturan series
// lock (alarm/font/loop tetap, kegagalan berganti tiap hari).
// Tiga kunci: HOOK (0-2s) -> CAPTION (word-pop) -> BEATS (2-30s).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const locks = {
  hook: "HOOK 0-2:06:00 alarm,blurred '+$?','AI traded 03:30-then broke'.",
  caption:
    "CAP:CapCut word-pop,Inter Black,lower-third safe;yellow=$/time/broke.",
  beats:
    "BEATS:2-9 02:00,9-16 fail,16-23 05:00 fix,23-28 reveal,28-30 'Tomorrow?'",
  stack: "STACK:Runway9:16+ElevenLabs+CapCut.",
  series: "LOCK alarm/font/loop;swap fail daily.",
};

const entry = [
  locks.hook,
  locks.caption,
  locks.beats,
  locks.stack,
  locks.series,
].join("");

// Gate kompetisi: program menulis entry.txt UTF-8, 1-280 karakter, 1 baris.
const chars = [...entry].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry must be 1-280 characters, got ${chars}`);
}
if (entry.includes("\n") || entry.trim() !== entry) {
  throw new Error("entry must be a single trimmed line");
}
const bytes = Buffer.from(entry + "\n", "utf8");
if (bytes.toString("utf8") !== entry + "\n") {
  throw new Error("entry is not valid UTF-8");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
