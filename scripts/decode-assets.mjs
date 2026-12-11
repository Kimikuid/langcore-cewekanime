// Decode binary assets stored as base64 text under assets-b64/ back to their
// original paths (character part PNGs, icons, og-cover, bgm, tray icon).
// Assets are stored this way so the repository can be pushed through
// text-only tooling; the decoded files are gitignored build inputs.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, statSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = join(root, 'assets-b64');

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...walk(p));
    else if (name.endsWith('.b64')) out.push(p);
  }
  return out;
}

let count = 0;
for (const file of walk(srcDir)) {
  const rel = relative(srcDir, file).replace(/\.b64$/, '');
  const dest = join(root, rel);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, Buffer.from(readFileSync(file, 'utf8'), 'base64'));
  count++;
}
console.log(`decode-assets: wrote ${count} files`);
