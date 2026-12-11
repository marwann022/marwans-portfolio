import { readFile, writeFile, mkdir, readdir, rm } from 'node:fs/promises';
import { loadEnv } from 'vite';
import { getPageMetadata, normalizeSiteUrl, publicPaths, legacyPaths, defaultSiteUrl } from '../src/lib/pageMetadata.js';

const siteUrl = normalizeSiteUrl(process.env.VITE_SITE_URL || loadEnv('production', process.cwd(), 'VITE_').VITE_SITE_URL || defaultSiteUrl);
const template = await readFile('dist/index.html', 'utf8');
const escapeHtml = value => value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

function pageHtml(path) {
  const meta = getPageMetadata(path, siteUrl);
  let html = template.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(meta.title)}</title>`);
  const imageType = /\.png$/i.test(meta.image) ? 'image/png' : /\.webp$/i.test(meta.image) ? 'image/webp' : 'image/jpeg';
  const tags = { description: meta.description, robots: meta.robots, 'og:url': meta.url, 'og:title': meta.title, 'og:description': meta.description, 'og:image': meta.image, 'og:image:type': imageType, 'og:image:alt': meta.imageAlt, 'twitter:title': meta.title, 'twitter:description': meta.description, 'twitter:image': meta.image, 'twitter:image:alt': meta.imageAlt };
  // Only pages with a dedicated 1200x630 card advertise fixed image dimensions.
  if (meta.imageWidth) {
    tags['og:image:width'] = String(meta.imageWidth);
    tags['og:image:height'] = String(meta.imageHeight);
  } else {
    html = html.replace(/\s*<meta property="og:image:(?:width|height)" content="[^"]*"\s*\/?>/g, '');
  }
  for (const [key, value] of Object.entries(tags)) {
    html = html.replace(new RegExp(`(<meta (?:name|property)="${key}" content=")[^"]*("\\s*/?>)`), (_, start, end) => `${start}${escapeHtml(value)}${end}`);
  }
  html = html.replace(/(<link rel="canonical" href=")[^"]*("\s*\/?>)/, (_, start, end) => `${start}${escapeHtml(meta.url)}${end}`);
  // Keep structured data consistent with the configured public domain.
  return html.replaceAll('https://marwans-portfolio-wine.vercel.app', siteUrl);
}

for (const path of publicPaths) {
  const directory = path === '/' ? 'dist' : `dist${path}`;
  await mkdir(directory, { recursive: true });
  await writeFile(`${directory}/index.html`, pageHtml(path));
}
// Old /projects URLs keep working and point their canonical at the new page.
for (const legacy of legacyPaths) {
  const target = legacy === '/projects' ? '/work' : legacy.replace('/projects/', '/work/');
  const html = pageHtml(target)
    .replace(/(<link rel="canonical" href=")[^"]*("\s*\/?>)/, (_, start, end) => `${start}${escapeHtml(new URL(target, siteUrl).href)}${end}`)
    .replace('content="index, follow"', 'content="noindex, follow"');
  await mkdir(`dist${legacy}`, { recursive: true });
  await writeFile(`dist${legacy}/index.html`, html);
}
await writeFile('dist/404.html', pageHtml('/not-found'));
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${publicPaths.map(path => `  <url><loc>${escapeHtml(new URL(path, siteUrl).href)}</loc></url>`).join('\n')}\n</urlset>\n`);
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);

// Editable design sources and OS metadata belong in the workspace, not on the public site.
async function removePrivateAssets(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = `${directory}/${entry.name}`;
    if (entry.isDirectory()) await removePrivateAssets(path);
    else if (/\.(psd|ai|log|map)$/i.test(entry.name) || entry.name === '.DS_Store') await rm(path);
  }
}
await removePrivateAssets('dist');
console.log(`Generated sharing HTML for ${publicPaths.length} pages (${siteUrl}).`);
