/* VERIFY / Cek sintaks JavaScript dan referensi file lokal tanpa dependensi. */
import { readdir, readFile, stat, writeFile, mkdir } from 'node:fs/promises';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const folder = path.join(root, 'dist');
async function walk(dir) {
  const result = [];
  for (const ent of await readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, ent.name);
    if (ent.isDirectory()) result.push(...await walk(file)); else result.push(file);
  }
  return result;
}
const files = await walk(folder);
const errors = [];
let parsed = 0, references = 0;
function isLocal(url) { return url && !/^(?:#|data:|blob:|https?:|mailto:|tel:|\/\/)/i.test(url); }
async function checkRef(url, from) {
  if (!isLocal(url)) return;
  const clean = url.split(/[?#]/)[0];
  if (!clean) return;
  const dest = path.resolve(path.dirname(from), clean);
  references++;
  try {
    if (!(await stat(dest)).isFile()) throw new Error();
  } catch { errors.push(`${path.relative(folder, from)} -> ${url}`); }
}
for (const file of files) {
  const ext = path.extname(file);
  if (ext === '.js') {
    try { new vm.Script(await readFile(file, 'utf8'), { filename: file }); parsed++; }
    catch (error) { errors.push(`Sintaks ${path.relative(folder, file)}: ${error.message}`); }
  }
  if (ext === '.css') {
    const text = (await readFile(file, 'utf8')).replace(/\/\*[\s\S]*?\*\//g, '');
    for (const match of text.matchAll(/url\(\s*['"]?([^'"\)]+)['"]?\s*\)/g)) await checkRef(match[1].trim(), file);
  }
  if (ext === '.html') {
    const text = await readFile(file, 'utf8');
    for (const match of text.matchAll(/\b(?:src|href)=["']([^"']+)["']/g)) await checkRef(match[1], file);
    if (/<(?:script|link)\b[^>]*(?:src|href)=["']https?:\/\//i.test(text)) errors.push('Ada dependensi CDN pada HTML.');
  }
}
const sandbox = { window: {} };
vm.runInNewContext(await readFile(path.join(folder, 'site.config.js'), 'utf8'), sandbox);
const config = sandbox.window.RANDY_SITE;
if (!config?.name || !config.hero?.title?.length || !config.story?.length) errors.push('Konfigurasi personal tidak lengkap.');
for (const [key, value] of Object.entries(config.socials || {})) {
  if (!value) continue;
  try { if (new URL(value).protocol !== 'https:') throw new Error(); }
  catch { errors.push(`URL sosial ${key} harus berupa https:// yang valid.`); }
}
const report = { checkedAt: new Date().toISOString(), files: files.length, javascriptParsed: parsed, localReferencesChecked: references, missingSocials: Object.keys(config.socials).filter(k => !config.socials[k]), errors };
await mkdir(path.join(root, 'checks'), { recursive: true });
await writeFile(path.join(root, 'checks', 'static-report.json'), JSON.stringify(report, null, 2) + '\n');
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
else {
  console.log(`✓ ${parsed} file JavaScript valid; ${references} referensi lokal ditemukan.`);
  console.log('ℹ URL sosial yang belum diisi: ' + (report.missingSocials.join(', ') || 'tidak ada'));
}
