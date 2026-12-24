import { projects, projectKeys } from '../data/projects.js';
import { archiveProjects, archiveKeys } from '../data/gallery.js';
import { projectsAr, archivesAr } from '../i18n/contentAr.js';

export const defaultSiteUrl = 'https://marwans-portfolio-wine.vercel.app';
export const publicPaths = [
  '/',
  '/projects',
  '/contact',
  ...projectKeys.map((id) => `/projects/${id}`),
  ...archiveKeys.map((id) => `/archive/${id}`),
];

export const arPublicPaths = publicPaths.map((p) => (p === '/' ? '/ar' : `/ar${p}`));
export const allPublicPaths = [...publicPaths, ...arPublicPaths];

const defaultShareCard = '/og-v3.jpg';

const shareCards = {
  '/': {
    path: '/og-v3.jpg',
    width: 1200,
    height: 630,
    altEn: 'Marwan Elgammal, Product Designer and UI Developer, next to an illustrated portrait of his face.',
    altAr: 'مروان الجمال، مصمم منتجات رقمية ومطوّر واجهات، بجانب رسم شخصي لوجهه.',
  },
  '/projects/smartmeet': {
    path: '/og-smartmeet.jpg',
    width: 1200,
    height: 630,
    altEn: 'SmartMeet case study: a meeting review screen with an executive summary, decision tracker and transcript.',
    altAr: 'دراسة حالة SmartMeet: شاشة مراجعة اجتماع تتضمن الملخص والقرارات والنص الكامل.',
  },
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
  const isAr = normalizedPath === '/ar' || normalizedPath.startsWith('/ar/');
  const lang = isAr ? 'ar' : 'en';
  const dir = isAr ? 'rtl' : 'ltr';
  const basePath = isAr ? (normalizedPath === '/ar' ? '/' : normalizedPath.slice(3) || '/') : normalizedPath;

  const slug = basePath.split('/')[2];
  const project = basePath.startsWith('/projects/') && Object.hasOwn(projects, slug) ? projects[slug] : null;
  const archive = basePath.startsWith('/archive/') && Object.hasOwn(archiveProjects, slug) ? archiveProjects[slug] : null;

  const pagesEn = {
    '/': [
      'Marwan Ashraf Elgammal — Product Designer & UI Developer',
      'Portfolio of Marwan Ashraf Elgammal — Product Designer & UI Developer specializing in UI/UX design, SaaS design systems, and frontend development.',
    ],
    '/projects': [
      'Selected Product Work & Case Studies — Marwan Ashraf Elgammal',
      'Explore product design case studies, healthcare experiences, enterprise CRM systems, and visual identities.',
    ],
    '/contact': [
      'Contact & Direct Brief — Marwan Ashraf Elgammal',
      'Get in touch with Marwan Ashraf Elgammal for product design, design systems, or frontend UI development opportunities.',
    ],
  };

  const pagesAr = {
    '/': [
      'مروان أشرف الجمال — مصمم منتجات رقمية ومطوّر واجهات',
      'معرض أعمال مروان أشرف الجمال — مصمم منتجات رقمية ومطوّر واجهات متخصص في تصميم UI/UX وأنظمة SaaS وتطوير الواجهات الأمامية.',
    ],
    '/projects': [
      'أعمال مختارة ودراسات حالة — مروان أشرف الجمال',
      'استكشف دراسات حالة تصميم المنتجات والواجهات، أنظمة CRM، وتطبيقات الرعاية الصحية والهويات البصرية.',
    ],
    '/contact': [
      'تواصل مباشر — مروان أشرف الجمال',
      'تواصل مع مروان أشرف الجمال لفرص تصميم المنتجات وأنظمة التصميم أو تطوير الواجهات الأمامية.',
    ],
  };

  const known = publicPaths.includes(basePath) && (isAr ? allPublicPaths.includes(normalizedPath) : true);
  const shareCard = known ? shareCards[basePath] : null;

  let title;
  let description;
  if (known && project) {
    if (isAr && Object.hasOwn(projectsAr, project.id)) {
      title = `${projectsAr[project.id].name} — دراسة حالة | مروان أشرف الجمال`;
      description = projectsAr[project.id].blurb;
    } else {
      title = `${project.name} — Case Study | Marwan Ashraf Elgammal`;
      description = project.blurb;
    }
  } else if (known && archive?.id === 'marketing212') {
    title = isAr ? 'حملات 212°F التسويقية | مروان أشرف الجمال' : '212°F Franchise Egypt — Marketing Campaigns | Marwan Ashraf Elgammal';
    description = isAr ? archivesAr[archive.id].summary : archive.summary;
  } else if (known && archive) {
    if (isAr && Object.hasOwn(archivesAr, archive.id)) {
      title = `${archivesAr[archive.id].name} — هوية بصرية وتصميم | مروان أشرف الجمال`;
      description = archivesAr[archive.id].summary;
    } else {
      title = `${archive.name} — Visual Identity & Brand System | Marwan Ashraf Elgammal`;
      description = archive.summary;
    }
  } else if (known) {
    [title, description] = (isAr ? pagesAr : pagesEn)[basePath];
  } else {
    [title, description] = isAr
      ? ['404 الصفحة غير موجودة — مروان أشرف الجمال', 'تعذّر العثور على هذه الصفحة. استكشف معرض الأعمال والمشاريع المختارة.']
      : ['404 Page Not Found — Marwan Ashraf Elgammal', 'This page could not be found. Explore the portfolio and selected projects.'];
  }

  const image = new URL(
    shareCard ? shareCard.path : known ? project?.image || archive?.image || defaultShareCard : defaultShareCard,
    origin
  ).href;

  const enUrl = new URL(basePath, origin).href;
  const arUrl = new URL(basePath === '/' ? '/ar' : `/ar${basePath}`, origin).href;
  const canonicalUrl = known ? (isAr ? arUrl : enUrl) : new URL(normalizedPath, origin).href;

  return {
    lang,
    dir,
    ogLocale: isAr ? 'ar_EG' : 'en_US',
    title,
    description,
    url: canonicalUrl,
    alternates: known ? { en: enUrl, ar: arUrl, xDefault: enUrl } : null,
    image,
    imageWidth: shareCard?.width,
    imageHeight: shareCard?.height,
    imageAlt: shareCard ? (isAr ? shareCard.altAr : shareCard.altEn) : `${title}.`,
    robots: known ? 'index, follow' : 'noindex, follow',
  };
}

export function applyPageMetadata(path, siteUrl = defaultSiteUrl) {
  const meta = getPageMetadata(path, siteUrl);
  document.documentElement.lang = meta.lang;
  document.documentElement.dir = meta.dir;
  document.title = meta.title;

  const values = {
    'meta[name="description"]': meta.description,
    'meta[name="robots"]': meta.robots,
    'meta[property="og:locale"]': meta.ogLocale,
    'meta[property="og:title"]': meta.title,
    'meta[property="og:description"]': meta.description,
    'meta[property="og:url"]': meta.url,
    'meta[property="og:image"]': meta.image,
    'meta[property="og:image:alt"]': meta.imageAlt,
    'meta[name="twitter:title"]': meta.title,
    'meta[name="twitter:description"]': meta.description,
    'meta[name="twitter:image"]': meta.image,
    'meta[name="twitter:image:alt"]': meta.imageAlt,
  };
  for (const [selector, content] of Object.entries(values)) {
    document.querySelector(selector)?.setAttribute('content', content);
  }
  for (const [selector, content] of [
    ['meta[property="og:image:width"]', meta.imageWidth],
    ['meta[property="og:image:height"]', meta.imageHeight],
  ]) {
    const tag = document.querySelector(selector);
    if (!tag) continue;
    if (content) tag.setAttribute('content', String(content));
    else tag.remove();
  }
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', meta.url);

  // Sync hreflang alternate links
  document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());
  if (meta.alternates) {
    const head = document.head;
    for (const [hreflang, href] of [
      ['en', meta.alternates.en],
      ['ar', meta.alternates.ar],
      ['x-default', meta.alternates.xDefault],
    ]) {
      const link = document.createElement('link');
      link.rel = 'alternate';
      link.hreflang = hreflang;
      link.href = href;
      head.appendChild(link);
    }
  }
}
