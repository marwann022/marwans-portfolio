// Generates the two responsive derivatives used by the site and writes the manifest
// the components read. Run with `npm run images` after adding or replacing a screen.
import sharp from 'sharp';
import { mkdir, writeFile, access } from 'node:fs/promises';
import { basename, extname } from 'node:path';
import { projectPresentation, archivePresentation } from '../src/data/projectPresentation.js';

const WIDTHS = [800, 1600];
const OUT_DIR = 'public/opt';
const manifestPath = 'src/data/imageManifest.json';

// Directory plus filename: /WeCare/Home.png and /212/Home.jpg must not collide.
const slug = path => path
  .replace(/^\//, '')
  .replace(extname(path), '')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '');

const sources = new Set();
for (const project of Object.values(projectPresentation)) {
  for (const screen of project.screens) sources.add(screen.image);
}
for (const entry of Object.values(archivePresentation)) {
  if (entry.cover) sources.add(entry.cover);
}

await mkdir(OUT_DIR, { recursive: true });
const manifest = {};

for (const source of sources) {
  const input = `public${source}`;
  try {
    await access(input);
  } catch {
    console.warn(`missing source, skipped: ${input}`);
    continue;
  }
  const meta = await sharp(input).metadata();
  const entry = { width: meta.width, height: meta.height };
  let previous = 0;
  for (const width of WIDTHS) {
    const target = Math.min(width, meta.width);
    if (target <= previous) continue;
    previous = target;
    const out = `${OUT_DIR}/${slug(source)}-${target}.webp`;
    await sharp(input)
      .resize({ width: target, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(out);
    entry[String(width)] = `/${out.replace(/^public\//, '')}`;
  }
  manifest[source] = entry;
}

await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Wrote ${Object.keys(manifest).length} image sets to ${OUT_DIR}`);
