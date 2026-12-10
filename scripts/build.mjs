/* BUILD / Salin sumber tanpa bundler atau dependensi npm eksternal. */
import { cp, mkdir, readdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'src');
const target = path.join(root, 'dist');
await rm(target, { recursive: true, force: true });
await mkdir(target, { recursive: true });
await cp(source, target, { recursive: true });

async function files(dir) {
  const result = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) result.push(...await files(file));
    else result.push(file);
  }
  return result;
}
const manifest = [];
for (const file of (await files(target)).sort()) {
  const content = await readFile(file);
  manifest.push({
    path: path.relative(target, file).split(path.sep).join('/'),
    bytes: content.length,
    sha256: createHash('sha256').update(content).digest('hex')
  });
}
await writeFile(path.join(target, 'asset-manifest.json'), JSON.stringify({
  project: 'Randy’s Webfolio',
  version: '1.0.0',
  builtAt: new Date().toISOString(),
  assets: manifest
}, null, 2) + '\n');
const total = manifest.reduce((n, file) => n + file.bytes, 0);
console.log(`✓ dist/ siap: ${manifest.length} file, ${(total / 1024 / 1024).toFixed(2)} MB. Semua aset runtime lokal.`);
