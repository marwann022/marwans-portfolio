import { projects, projectKeys } from '../data/projects.js';
import { archiveProjects, archiveKeys } from '../data/gallery.js';

export const defaultSiteUrl = 'https://marwans-portfolio-wine.vercel.app';
export const publicPaths = ['/', '/work', '/archive', '/contact', ...projectKeys.map(id => `/work/${id}`), ...archiveKeys.map(id => `/archive/${id}`)];
// Older project URLs are still linked from applications that have already gone out.
export const legacyPaths = ['/projects', ...projectKeys.map(id => `/projects/${id}`)];

// Site-wide fallback share image, used for any route without a dedicated card or project image.
const defaultShareCard = '/og-v3.jpg';

// Route-specific 1200x630 share cards. Only routes listed here advertise fixed image dimensions.
const shareCards = {
  '/': {
    path: '/og-v3.jpg',
    width: 1200,
    height: 630,
    alt: 'Marwan Elgammal, UX/UI designer and front-end developer.'
  },
  '/work/smartmeet': {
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
  const project = normalizedPath.startsWith('/work/') && Object.hasOwn(projects, slug) ? projects[slug] : null;
  const archive = normalizedPath.startsWith('/archive/') && Object.hasOwn(archiveProjects, slug) ? archiveProjects[slug] : null;
  const pages = {
    '/': ['Marwan Elgammal | UX/UI designer and front-end developer', 'Portfolio of Marwan Elgammal, UX/UI designer and front-end developer in Ismailia, Egypt. Four case studies in enterprise product design and Vue front-end work.'],
    '/work': ['Work | Marwan Elgammal', 'Four case studies: a pharmaceutical CRM, an AI meeting workspace, a live recruitment site and a healthcare booking flow.'],
    '/archive': ['Archive | Marwan Elgammal', 'Identities, campaigns and visual work outside the four product case studies.'],
    '/contact': ['Contact | Marwan Elgammal', 'Email Marwan Elgammal about product design or front-end roles, remote or in Cairo.']
  };
  const known = publicPaths.includes(normalizedPath);
  const shareCard = known ? shareCards[normalizedPath] : null;
  const [title, description] = known && project
    ? [`${project.name} case study | Marwan Elgammal`, project.blurb]
    : known && archive
      ? [`${archive.name} | Marwan Elgammal`, archive.summary]
      : pages[normalizedPath] || ['404 Page not found | Marwan Elgammal', 'This page could not be found. Work and Archive are one click away.'];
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
