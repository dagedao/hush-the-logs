// Fastest Log Secret Redactor: Mask PII & Keys
//
// Reads the single /input/<id>.in log and writes /output/<id>.out with, in
// exact order: API keys -> [KEY], emails -> [EMAIL], cards -> [CARD].
//
// Speed notes: every character the three patterns name is ASCII and matches
// never contain non-ASCII, so the file is handled as latin1 (one byte = one
// char) instead of UTF-8. That skips UTF-8 decode/encode entirely and maps
// bytes 1:1, so all non-matching bytes (accents, emoji, CR LF) pass through
// byte-for-byte. V8's regex engine with three whole-text replace passes is
// faster than a hand-written scanner; cheap includes() guards skip a pass
// when its trigger character is absent.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(inDir).find((f) => f.endsWith('.in'));
let text = readFileSync(inDir + '/' + name, 'latin1');
if (text.includes('k_')) text = text.replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]');
if (text.includes('@')) text = text.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]');
text = text.replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]');
const outPath = outDir + '/' + name.slice(0, -3) + '.out';
try {
  writeFileSync(outPath, text, 'latin1');
} catch {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, text, 'latin1');
}
