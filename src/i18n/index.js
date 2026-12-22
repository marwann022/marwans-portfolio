import { computed, ref } from 'vue';
import { en } from './en.js';
import { ar } from './ar.js';
import { projectsAr, archivesAr } from './contentAr.js';

export const LOCALE_STORAGE_KEY = 'marwan_portfolio_locale_v1';
export const SUPPORTED_LOCALES = ['en', 'ar'];

const dictionaries = { en, ar };
const activeLocale = ref('en');

export function getLocaleFromPath(path = '/') {
  const clean = String(path || '/').replace(/\/+$/, '') || '/';
  return clean === '/ar' || clean.startsWith('/ar/') ? 'ar' : 'en';
}

export function stripLocalePrefix(path = '/') {
  const clean = String(path || '/').replace(/\/+$/, '') || '/';
  if (clean === '/ar') return '/';
  if (clean.startsWith('/ar/')) return clean.slice(3) || '/';
  return clean;
}

export function localePath(path = '/', locale = activeLocale.value) {
  if (!path) return locale === 'ar' ? '/ar' : '/';
  if (/^(https?:|mailto:|tel:|#)/i.test(path)) return path;

  const [pathAndQuery, hash = ''] = String(path).split('#');
  const [rawPath, query = ''] = pathAndQuery.split('?');
  const basePath = stripLocalePrefix(rawPath || '/');

  const localizedBase =
    locale === 'ar'
      ? basePath === '/'
        ? '/ar'
        : `/ar${basePath}`
      : basePath;

  return `${localizedBase}${query ? `?${query}` : ''}${hash ? `#${hash}` : ''}`;
}

export function readStoredLocale() {
  if (typeof window === 'undefined') return null;
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    return saved === 'ar' || saved === 'en' ? saved : null;
  } catch {
    return null;
  }
}

export function saveStoredLocale(locale) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Storage blocked — rely on current route safely.
  }
}

export function applyDocumentLocale(locale) {
  const next = locale === 'ar' ? 'ar' : 'en';
  activeLocale.value = next;
  if (typeof document !== 'undefined') {
    const html = document.documentElement;
    html.lang = next;
    html.dir = next === 'ar' ? 'rtl' : 'ltr';
  }
}

function getByPath(obj, path) {
  return path.split('.').reduce((acc, part) => (acc && Object.hasOwn(acc, part) ? acc[part] : undefined), obj);
}

export function translate(key, params = {}, locale = activeLocale.value) {
  const dict = dictionaries[locale] || en;
  let value = getByPath(dict, key);
  if (value === undefined) value = getByPath(en, key);
  if (typeof value !== 'string') return value ?? key;
  return value.replace(/\{(\w+)\}/g, (_, token) =>
    params[token] !== undefined ? String(params[token]) : `{${token}}`
  );
}

export function formatLocaleNumber(n, locale = activeLocale.value) {
  try {
    return new Intl.NumberFormat(locale === 'ar' ? 'ar-EG' : 'en-US').format(n);
  } catch {
    return String(n);
  }
}

/**
 * Arabic-aware plural formatting for remaining projects ("عرض ٣ مشاريع إضافية", etc.)
 */
export function formatRemainingProjects(count, locale = activeLocale.value) {
  if (locale !== 'ar') {
    return count === 1 ? 'Load 1 more project' : `Load more projects (+${count})`;
  }
  const num = formatLocaleNumber(count, 'ar');
  if (count === 0) return 'لا توجد مشاريع إضافية';
  if (count === 1) return 'عرض مشروع إضافي واحد';
  if (count === 2) return 'عرض مشروعين إضافيين';
  if (count >= 3 && count <= 10) return `عرض ${num} مشاريع إضافية`;
  return `عرض ${num} مشروعًا إضافيًا`;
}

export function formatProjectsCountLabel(count, locale = activeLocale.value) {
  if (locale !== 'ar') {
    return count === 1 ? '1 project' : `${count} projects`;
  }
  const num = formatLocaleNumber(count, 'ar');
  if (count === 0) return 'لا توجد مشاريع';
  if (count === 1) return 'مشروع واحد';
  if (count === 2) return 'مشروعان';
  if (count >= 3 && count <= 10) return `${num} مشاريع`;
  return `${num} مشروعًا`;
}

export function getLocalizedProjectContent(project, look, locale = activeLocale.value) {
  if (!project || !look) return null;
  if (locale !== 'ar' || !Object.hasOwn(projectsAr, project.id)) {
    return {
      name: project.name,
      type: look.type,
      role: look.role,
      roleTitle: project.meta?.roleTitle || look.role,
      stage: look.stage,
      period: project.meta?.period || '',
      techStack: project.meta?.techStack || '',
      cardHook: look.cardHook,
      tagline: look.tagline,
      brief: look.brief,
      solution: look.solution,
      blurb: project.blurb,
      delivered: project.outcomes?.delivered || '',
      facts: project.facts || [],
      contribution: look.contribution || [],
      takeaways: look.takeaways || [],
      collaboratedOn: project.ownershipBreakdown?.collaboratedOn || '',
      outOfScope: project.ownershipBreakdown?.outOfScope || '',
      decisions: project.decisions || [],
      screens: look.screens || [],
    };
  }
  const arP = projectsAr[project.id];
  return {
    name: arP.name,
    type: arP.type,
    role: arP.role,
    roleTitle: arP.role,
    stage: arP.stage,
    period: arP.period,
    techStack: project.meta?.techStack || '',
    cardHook: arP.cardHook,
    tagline: arP.tagline,
    brief: arP.brief,
    solution: arP.solution,
    blurb: arP.blurb,
    delivered: arP.delivered,
    facts: arP.facts,
    contribution: arP.contribution,
    takeaways: arP.takeaways,
    collaboratedOn: arP.collaboratedOn,
    outOfScope: arP.outOfScope,
    decisions: arP.decisions,
    screens: (look.screens || []).map((s) => ({
      ...s,
      label: arP.screens?.[s.id]?.label || s.label,
      caption: arP.screens?.[s.id]?.caption || s.caption,
    })),
  };
}

export function getLocalizedArchiveContent(archive, meta, locale = activeLocale.value) {
  if (!archive || !meta) return null;
  if (locale !== 'ar' || !Object.hasOwn(archivesAr, archive.id)) {
    return {
      name: archive.name,
      type: meta.type,
      role: archive.role || meta.role,
      stage: meta.stage,
      year: archive.year,
      cardHook: meta.cardHook,
      summary: archive.summary,
      responsibilities: archive.responsibilities,
      scope: archive.scope,
      designDirection: archive.designDirection,
      groupTitles: {},
      mockupTitles: {},
    };
  }
  const arA = archivesAr[archive.id];
  return {
    name: arA.name,
    type: arA.type,
    role: arA.role,
    stage: arA.stage,
    year: arA.year,
    cardHook: arA.cardHook,
    summary: arA.summary,
    responsibilities: arA.responsibilities,
    scope: arA.scope,
    designDirection: arA.designDirection,
    groupTitles: arA.groups || {},
    mockupTitles: arA.mockupTitles || {},
  };
}

export function useI18n() {
  const locale = computed(() => activeLocale.value);
  const isRtl = computed(() => activeLocale.value === 'ar');

  function t(key, params = {}) {
    return translate(key, params, activeLocale.value);
  }

  function lPath(path) {
    return localePath(path, activeLocale.value);
  }

  return {
    locale,
    isRtl,
    t,
    lPath,
    formatNumber: (n) => formatLocaleNumber(n, activeLocale.value),
    formatRemainingProjects: (n) => formatRemainingProjects(n, activeLocale.value),
    formatProjectsCount: (n) => formatProjectsCountLabel(n, activeLocale.value),
  };
}

export { en, ar, projectsAr, archivesAr };
