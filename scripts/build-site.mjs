/**
 * Assembles the static site into ./dist — the folder Cloudflare Pages publishes.
 * Run `npm run build` so the Tailwind CSS is regenerated first.
 */
import { rm, mkdir, cp } from 'node:fs/promises';

const root = process.cwd();
const dist = `${root}/dist`;

const PAGES = ['index.html', 'lop-hoc.html', 've-lop-gio.html'];
const ROOT_FILES = ['_headers', '_redirects'];
const ASSET_DIRS = ['css', 'js', 'images'];

await rm(dist, { recursive: true, force: true });
await mkdir(`${dist}/assets`, { recursive: true });

for (const page of PAGES) {
  await cp(`${root}/${page}`, `${dist}/${page}`);
}

for (const file of ROOT_FILES) {
  try {
    await cp(`${root}/${file}`, `${dist}/${file}`);
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
}

for (const dir of ASSET_DIRS) {
  await cp(`${root}/assets/${dir}`, `${dist}/assets/${dir}`, { recursive: true });
}

await cp(`${root}/assets/favicon.svg`, `${dist}/assets/favicon.svg`);
await cp(`${root}/assets/NK.svg`, `${dist}/assets/NK.svg`);

console.log('dist/ ready');
