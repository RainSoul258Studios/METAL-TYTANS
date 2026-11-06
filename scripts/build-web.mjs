import { cp, mkdir, copyFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const out = new URL('../www/', import.meta.url);
await mkdir(out, { recursive: true });
for (const file of ['Metal_Tytans_Index.html', 'manifest.webmanifest', 'sw.js', 'offline.html', 'icon.svg']) {
  await copyFile(new URL(file, root), new URL(file, out));
}
console.log('PWA assets copied to www/.');
