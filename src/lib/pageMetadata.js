import { projects, projectKeys } from '../data/projects.js';
import { archiveProjects, archiveKeys } from '../data/gallery.js';

export const defaultSiteUrl = 'https://marwans-portfolio-wine.vercel.app';
export const publicPaths = ['/', '/projects', '/contact', ...projectKeys.map(id => `/projects/${id}`), ...archiveKeys.map(id => `/archive/${id}`)];

// Site-wide fallback share image, used for any route without a dedicated card or project image.
const defaultShareCard = '/og-v2.jpg';

// Route-specific 1200x630 share cards. Only routes listed here advertise fixed image dimensions.
const shareCards = {
  '/': {
    path: '/og-v2.jpg',
    width: 1200,
    height: 630,
    alt: 'Marwan Ashraf Elgammal, UX/UI designer and front-end developer, with the SmartMeet AI meeting workspace and the VActives recruitment website.'
  },
  '/projects/smartmeet': {
    path: '/og-smartmeet.jpg',
    width: 1200,
    height: 630,
    alt: 'SmartMeet case study: a meeting review screen with an executive summary, decision tracker and transcript.'
  }
};

export function normalizeSiteUrl(value = defaultSiteUrl) {
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('VITE_SITE_URL must be a public HTTPS origin without a path or credentials.');
  }
  return url.origin;
}

export function getPageMetadata(path, siteUrl = defaultSiteUrl) {
  const origin = normalizeSiteUrl(siteUrl);
  const normalizedPath = path.replace(/\/+$/, '') || '/';
  const slug = normalizedPath.split('/')[2];
  const project = normalizedPath.startsWith('/projects/') && Object.hasOwn(projects, slug) ? projects[slug] : null;
  const archive = normalizedPath.startsWith('/archive/') && Object.hasOwn(archiveProjects, slug) ? archiveProjects[slug] : null;
  const pages = {
    '/': ['Marwan Ashraf Elgammal — Product & UI/UX Designer', 'Portfolio of Marwan Ashraf Elgammal, Product & UI/UX Designer with frontend experience specializing in SaaS systems, Vue 3 applications, and interaction design.'],
    '/projects': ['Selected Product Work & Case Studies — Marwan Ashraf Elgammal', 'Explore product design case studies, healthcare experiences, enterprise CRM systems, and visual identities.'],
    '/contact': ['Contact & Primary Inbox — Marwan Ashraf Elgammal', 'Get in touch with Marwan Ashraf Elgammal for product design, design systems, or frontend development opportunities.']
  };
  const known = publicPaths.includes(normalizedPath);
  const shareCard = known ? shareCards[normalizedPath] : null;
  const [title, description] = known && project
    ? [`${project.name} — Case Study | Marwan Ashraf Elgammal`, project.blurb]
    : known && archive
      ? [`${archive.name} — Visual Identity & Brand System | Marwan Ashraf Elgammal`, archive.summary]
      : pages[normalizedPath] || ['404 Page Not Found — Marwan Ashraf Elgammal', 'This page could not be found. Explore the portfolio and selected projects.'];
  const image = new URL(
    shareCard ? shareCard.path : known ? project?.image || archive?.image || defaultShareCard : defaultShareCard,
    origin
  ).href;
  return {
    title, description,
    url: new URL(normalizedPath, origin).href,
    image,
    imageWidth: shareCard?.width,
    imageHeight: shareCard?.height,
    imageAlt: shareCard?.alt || `${title}.`,
    robots: known ? 'index, follow' : 'noindex, follow'
  };
}

export function applyPageMetadata(path, siteUrl = defaultSiteUrl) {
  const meta = getPageMetadata(path, siteUrl);
  document.title = meta.title;
  const values = {
    'meta[name="description"]': meta.description,
    'meta[name="robots"]': meta.robots,
    'meta[property="og:title"]': meta.title,
    'meta[property="og:description"]': meta.description,
    'meta[property="og:url"]': meta.url,
    'meta[property="og:image"]': meta.image,
    'meta[property="og:image:alt"]': meta.imageAlt,
    'meta[name="twitter:title"]': meta.title,
    'meta[name="twitter:description"]': meta.description,
    'meta[name="twitter:image"]': meta.image,
    'meta[name="twitter:image:alt"]': meta.imageAlt
  };
  for (const [selector, content] of Object.entries(values)) document.querySelector(selector)?.setAttribute('content', content);
  for (const [selector, content] of [['meta[property="og:image:width"]', meta.imageWidth], ['meta[property="og:image:height"]', meta.imageHeight]]) {
    const tag = document.querySelector(selector);
    if (!tag) continue;
    if (content) tag.setAttribute('content', String(content));
    else tag.remove();
  }
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', meta.url);
}
