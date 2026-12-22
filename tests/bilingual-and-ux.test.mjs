import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { en } from '../src/i18n/en.js';
import { ar } from '../src/i18n/ar.js';
import { projectsAr, archivesAr } from '../src/i18n/contentAr.js';
import { stripLocalePrefix, localePath, getLocaleFromPath, formatRemainingProjects } from '../src/i18n/index.js';
import { projects, projectKeys } from '../src/data/projects.js';
import { archiveKeys } from '../src/data/gallery.js';
import { sortProjectEntries } from '../src/lib/projectOrdering.js';
import { getPageMetadata, allPublicPaths, arPublicPaths, publicPaths, defaultSiteUrl } from '../src/lib/pageMetadata.js';

function collectLeafKeys(obj, prefix = '') {
  const keys = [];
  for (const [k, v] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      keys.push(...collectLeafKeys(v, path));
    } else {
      keys.push(path);
    }
  }
  return keys.sort();
}

test('English and Arabic UI dictionaries have identical key structure', () => {
  const enKeys = collectLeafKeys(en);
  const arKeys = collectLeafKeys(ar);
  assert.deepEqual(arKeys, enKeys);
});

test('Arabic content covers all 7 product case studies and all 3 brand archive collections', () => {
  for (const id of projectKeys) {
    assert.ok(projectsAr[id], `Missing Arabic case study content for ${id}`);
    assert.ok(projectsAr[id].tagline && projectsAr[id].brief && projectsAr[id].solution, id);
  }
  for (const id of archiveKeys) {
    assert.ok(archivesAr[id], `Missing Arabic archive content for ${id}`);
    assert.ok(archivesAr[id].summary && archivesAr[id].type, id);
  }
});

test('locale path helpers preserve slugs, queries, and hashes cleanly', () => {
  assert.equal(getLocaleFromPath('/'), 'en');
  assert.equal(getLocaleFromPath('/projects/wecare'), 'en');
  assert.equal(getLocaleFromPath('/ar'), 'ar');
  assert.equal(getLocaleFromPath('/ar/projects/wecare'), 'ar');

  assert.equal(stripLocalePrefix('/ar'), '/');
  assert.equal(stripLocalePrefix('/ar/projects/wecare'), '/projects/wecare');
  assert.equal(stripLocalePrefix('/projects/wecare'), '/projects/wecare');

  assert.equal(localePath('/', 'ar'), '/ar');
  assert.equal(localePath('/projects/wecare#project-screens', 'ar'), '/ar/projects/wecare#project-screens');
  assert.equal(localePath('/ar/projects/wecare#project-screens', 'en'), '/projects/wecare#project-screens');
  assert.equal(localePath('/contact?topic=role', 'ar'), '/ar/contact?topic=role');

  assert.match(formatRemainingProjects(3, 'en'), /3/);
  assert.match(formatRemainingProjects(3, 'ar'), /[3٣]/);
});

test('sortProjectEntries orders Newest deterministically by verified sortDate', () => {
  const entries = projectKeys.map((id) => ({ id, project: projects[id] }));
  const newest = sortProjectEntries(entries, 'newest', [], 'en').map((e) => e.id);
  // 2026 projects first: vactives (Oct 2026) -> goldera (May 2026) -> smartmeet (2026), then hmz (2025), then 2024 projects
  assert.equal(newest[0], 'vactives');
  assert.equal(newest[1], 'goldera');
  assert.equal(newest[2], 'smartmeet');
  assert.equal(newest[3], 'hmz');
  assert.deepEqual(new Set(newest.slice(4)), new Set(['wecare', 'franchise212', 'imdb']));

  const alpha = sortProjectEntries(entries, 'alpha', [], 'en').map((e) => e.project.name);
  assert.equal(alpha[0], '212°F Franchise');
});

test('bilingual production build emits 26 HTML pages with lang, dir, og:locale, canonical, hreflang, and sitemap', async () => {
  assert.equal(publicPaths.length, 13);
  assert.equal(arPublicPaths.length, 13);
  assert.equal(allPublicPaths.length, 26);

  for (const path of allPublicPaths) {
    const html = await readFile(`dist${path === '/' ? '' : path}/index.html`, 'utf8');
    const meta = getPageMetadata(path);
    assert.ok(html.includes(`<html lang="${meta.lang}" dir="${meta.dir}">`), `Missing lang/dir on ${path}`);
    assert.ok(html.includes(`<meta property="og:locale" content="${meta.ogLocale}" />`), `Missing og:locale on ${path}`);
    assert.ok(html.includes(`<link rel="canonical" href="${meta.url}" />`), `Missing canonical on ${path}`);
    assert.ok(html.includes(`<link rel="alternate" hreflang="en" href="${meta.alternates.en}" />`), `Missing hreflang=en on ${path}`);
    assert.ok(html.includes(`<link rel="alternate" hreflang="ar" href="${meta.alternates.ar}" />`), `Missing hreflang=ar on ${path}`);
    assert.ok(html.includes(`<link rel="alternate" hreflang="x-default" href="${meta.alternates.xDefault}" />`), `Missing hreflang=x-default on ${path}`);
  }

  const sitemap = await readFile('dist/sitemap.xml', 'utf8');
  for (const path of allPublicPaths) {
    assert.ok(sitemap.includes(`<loc>${new URL(path, defaultSiteUrl).href}</loc>`), `Missing sitemap entry for ${path}`);
  }

  const html404 = await readFile('dist/404.html', 'utf8');
  assert.ok(html404.includes('content="noindex, follow"'));
});

test('equal-height grid rules are preserved in portfolio.css and ProjectsView.vue', async () => {
  const css = await readFile('src/styles/portfolio.css', 'utf8');
  const projectsView = await readFile('src/views/ProjectsView.vue', 'utf8');
  assert.match(css, /\.work-grid[\s\S]*grid-auto-rows:\s*1fr/);
  assert.match(css, /\.work-card-link[\s\S]*height:\s*100%/);
  assert.match(projectsView, /\.draggable-card-shell[\s\S]*min-width:\s*0/);
  assert.match(projectsView, /\.brand-grid[\s\S]*grid-auto-rows:\s*1fr/);
});
