// Uploads ../media to your Vercel Blob store and writes ../config.js with the store URL.
// Usage (from the repo root):
//   cd tools && npm install
//   BLOB_READ_WRITE_TOKEN=your_token node upload-media.mjs
import { put, list } from '@vercel/blob';
import { readdir, readFile, writeFile, stat } from 'node:fs/promises';
import { join, relative, extname } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const mediaDir = join(root, 'media');
if (!process.env.BLOB_READ_WRITE_TOKEN) { console.error('Set BLOB_READ_WRITE_TOKEN first.'); process.exit(1); }

async function walk(d) { const out = []; for (const e of await readdir(d, { withFileTypes: true })) { const p = join(d, e.name); if (e.isDirectory()) out.push(...await walk(p)); else out.push(p); } return out; }
const types = { '.mp3': 'audio/mpeg', '.mp4': 'video/mp4' };

const existing = new Map();
let cursor;
do { const r = await list({ cursor, limit: 1000 }); r.blobs.forEach(b => existing.set(b.pathname, b.size)); cursor = r.cursor; } while (cursor);

const files = (await walk(mediaDir)).filter(f => types[extname(f)]);
let base = null, done = 0, skipped = 0;
for (const f of files) {
  const pathname = relative(mediaDir, f).split('\\').join('/');
  const size = (await stat(f)).size;
  if (existing.get(pathname) === size) { skipped++; continue; }
  const r = await put(pathname, await readFile(f), { access: 'public', addRandomSuffix: false, allowOverwrite: true, contentType: types[extname(f)], cacheControlMaxAge: 31536000 });
  base = base || r.url.slice(0, r.url.length - pathname.length - 1);
  done++; process.stdout.write(`\r${done + skipped}/${files.length} ${pathname}                    `);
}
if (!base) { const r = await list({ limit: 1 }); base = r.blobs.length ? new URL(r.blobs[0].url).origin : null; }
console.log(`\nUploaded ${done}, already there ${skipped}. Store URL: ${base}`);
if (base) {
  await writeFile(join(root, 'config.js'), `// Media is served from your Vercel Blob store.\nwindow.MEDIA_BASE = "${base}";\n`);
  console.log('Wrote config.js. Now commit and push it:  git add config.js && git commit -m "Set media URL" && git push');
}
