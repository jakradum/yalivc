// Integrity lock for src/kit. `node scripts/kit-lock.mjs` verifies; `--update` rewrites the lock.
// Only Pranav updates the lock (the kit-guard hook blocks agents from touching src/kit and this file).
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const KIT = join(ROOT, 'src/kit');
const LOCK = join(KIT, '.kit-lock.json');
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
export function kitHashes() {
  const out = {};
  for (const f of walk(KIT).sort()) {
    if (f === LOCK || f.endsWith('.DS_Store')) continue;
    out[f.slice(KIT.length + 1)] = createHash('sha256').update(readFileSync(f)).digest('hex');
  }
  return out;
}
export function verifyKit() {
  if (!existsSync(LOCK)) return ['src/kit/.kit-lock.json is missing'];
  const want = JSON.parse(readFileSync(LOCK, 'utf8')); const have = kitHashes(); const bad = [];
  for (const k of new Set([...Object.keys(want), ...Object.keys(have)])) {
    if (!have[k]) bad.push(`kit file removed: ${k}`); else if (!want[k]) bad.push(`kit file added: ${k}`); else if (want[k] !== have[k]) bad.push(`kit file changed: ${k}`);
  }
  return bad;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv.includes('--update')) { writeFileSync(LOCK, JSON.stringify(kitHashes(), null, 1) + '\n'); console.log('kit lock updated'); }
  else { const bad = verifyKit(); if (bad.length) { console.error('Kit changed without the owner updating the lock:\n' + bad.join('\n')); process.exit(1); } console.log('kit intact'); }
}
