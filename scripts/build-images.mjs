import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const outDir = path.join(root, 'assets', 'images');
const sourceDir = path.join(root, 'assets', 'source');

await mkdir(path.join(outDir, 'hero'), { recursive: true });

const heroSizes = [
  { width: 960, height: 540 },
  { width: 1280, height: 720 },
  { width: 1672, height: 941 },
  { width: 2048, height: 1152 }, // 2K for large / high-DPI screens
];

const heroSource = (name) => path.join(sourceDir, 'main', `${name}.${name === 'main1' ? 'jpg' : 'png'}`);

const jobs = [
  // Hero slides: responsive widths so phones stay light and large screens stay sharp.
  ...['main1', 'main2', 'main3'].flatMap((name) =>
    heroSizes.map(({ width, height }) => ({
      input: heroSource(name),
      output: path.join(outDir, 'hero', `${name}-${width}.webp`),
      width,
      height,
    })),
  ),
  // Team photo used on the "Về Lớp Gió" page.
  {
    input: path.join(sourceDir, 'staff.png'),
    output: path.join(outDir, 'staff-768.webp'),
    width: 768,
  },
  {
    input: path.join(sourceDir, 'staff.png'),
    output: path.join(outDir, 'staff-1536.webp'),
    width: 1536,
  },
  // Social sharing card.
  {
    input: heroSource('main1'),
    output: path.join(outDir, 'og-lop-gio.jpg'),
    width: 1200,
    height: 630,
    jpeg: true,
  },
];

for (const job of jobs) {
  let pipeline = sharp(job.input).resize({
    width: job.width,
    height: job.height,
    fit: 'cover',
    withoutEnlargement: true,
  });

  pipeline = job.jpeg
    ? pipeline.jpeg({ quality: 82, mozjpeg: true })
    : pipeline.webp({ quality: 82, effort: 5 });

  const info = await pipeline.toFile(job.output);
  console.log(`${path.relative(root, job.output)}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`);
}
