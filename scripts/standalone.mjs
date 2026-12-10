/* STANDALONE / Buat satu HTML offline agar preview tidak memerlukan jaringan. */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const folder = path.join(root, 'dist');
const output = path.join(root, 'releases', 'Randy-Webfolio-preview.html');
const mime = { '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff': 'font/woff', '.woff2': 'font/woff2' };
const uriCache = new Map();
async function dataUri(file) {
  if (!uriCache.has(file)) {
    const bytes = await readFile(file);
    uriCache.set(file, `data:${mime[path.extname(file)] || 'application/octet-stream'};base64,${bytes.toString('base64')}`);
  }
  return uriCache.get(file);
}
async function replaceAsync(str, regex, fn) {
  const matches = [...str.matchAll(regex)];
  const replacements = await Promise.all(matches.map(fn));
  let i = 0;
  return str.replace(regex, () => replacements[i++]);
}
const safeScript = s => s.replace(/<\/script/gi, '<\\/script');
let html = await readFile(path.join(folder, 'index.html'), 'utf8');
html = await replaceAsync(html, /<link\b(?=[^>]*rel="stylesheet")[^>]*href="([^"]+)"[^>]*\/?\s*>|<link\b[^>]*href="([^"]+)"[^>]*rel="stylesheet"[^>]*\/?\s*>/g, async m => {
  const cssFile = path.join(folder, m[1] || m[2]);
  const css = await replaceAsync(await readFile(cssFile, 'utf8'), /url\(\s*['"]?([^'"\)]+)['"]?\s*\)/g, async u => {
    const url = u[1].trim();
    if (/^(?:data:|https?:|#)/.test(url)) return u[0];
    return `url("${await dataUri(path.resolve(path.dirname(cssFile), url))}")`;
  });
  return `<style data-source="${m[1] || m[2]}">\n${css}\n</style>`;
});
html = await replaceAsync(html, /<script\b[^>]*src="([^"]+)"[^>]*>\s*<\/script>/g, async m => {
  let js = await readFile(path.join(folder, m[1]), 'utf8');
  // Big-logo adalah satu-satunya Image dinamis; mesh telah disediakan melalui map.
  if (m[1].endsWith('mask-scroll.js')) {
    const bigLogo = await dataUri(path.join(folder, 'assets/big-logo.svg'));
    js = js.replaceAll("'assets/big-logo.svg'", JSON.stringify(bigLogo));
  }
  return `<script data-source="${m[1]}">\n${safeScript(js)}\n</script>`;
});
html = await replaceAsync(html, /(?<=\s)(src|href)="((?:assets\/|fonts\/)[^"]+)"/g, async m => `${m[1]}="${await dataUri(path.join(folder, m[2]))}"`);
// Library dan mesh lazy tidak dijadikan request; boot mengeksekusi teks lokal ini.
const lazyPaths = [
  'vendor/three.min.js', 'assets/about/figure.js', 'assets/about/skeleton.js',
  'assets/about/head.js', 'assets/about/head-map.js', 'assets/about/skull.js',
  'assets/about/figure-lite.js', 'assets/about/logo.js', 'js/engine/loader.js'
];
const scripts = {};
for (const rel of lazyPaths) scripts[rel] = await readFile(path.join(folder, rel), 'utf8');
const payload = JSON.stringify(scripts).replaceAll('<', '\\u003c');
// Fungsi replacer wajib: kode vendor mengandung "$&" yang bukan token pengganti HTML.
html = html.replace('<head>', () => `<head>\n<!-- Preview mandiri: seluruh dependensi tertanam, tanpa CDN. -->\n<script>window.WEBFOLIO_SCRIPTS=${payload};</script>`);
// Metadata OG hanya dibaca crawler; preview offline tidak memerlukan gambar remote.
html = html.replace(/(<meta\s+content=")assets\/social-preview.jpg("\s+property="og:image"\s*\/?\s*>)/, '$1$2');
await mkdir(path.dirname(output), { recursive: true });
await writeFile(output, html);
console.log(`✓ ${path.relative(root, output)} (${(Buffer.byteLength(html) / 1024 / 1024).toFixed(2)} MB).`);
