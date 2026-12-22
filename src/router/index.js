import { createRouter, createWebHistory } from "vue-router";
import HomeView from "@/views/HomeView.vue";
import { nextTick } from "vue";
import { applyPageMetadata, defaultSiteUrl } from "@/lib/pageMetadata.js";
import {
  applyDocumentLocale,
  getLocaleFromPath,
  readStoredLocale,
  stripLocalePrefix,
} from "@/i18n/index.js";
import { projectsViewState } from "@/composables/useViewState.js";

const ProjectsView = () => import("@/views/ProjectsView.vue");
const ContactView = () => import("@/views/ContactView.vue");
const CaseStudyView = () => import("@/views/CaseStudyView.vue");
const VisualArchiveDetailView = () => import("@/views/VisualArchiveDetailView.vue");
const NotFoundView = () => import("@/views/NotFoundView.vue");

const routes = [
  // English routes (original URLs preserved)
  { path: "/", name: "home", component: HomeView, meta: { section: "home", locale: "en" } },
  { path: "/projects", name: "projects", component: ProjectsView, meta: { section: "projects", locale: "en" } },
  { path: "/work", redirect: "/projects" },
  { path: "/about", redirect: "/#about" },
  { path: "/contact", name: "contact", component: ContactView, meta: { section: "contact", locale: "en" } },
  { path: "/projects/:slug", name: "case-study", component: CaseStudyView, props: true, meta: { section: "projects", locale: "en" } },
  { path: "/archive/:slug", name: "archive-detail", component: VisualArchiveDetailView, props: true, meta: { section: "projects", locale: "en" } },

  // Arabic routes (/ar prefix with localized aliases)
  { path: "/ar", name: "ar-home", component: HomeView, meta: { section: "home", locale: "ar" } },
  { path: "/ar/projects", name: "ar-projects", component: ProjectsView, meta: { section: "projects", locale: "ar" } },
  { path: "/ar/work", redirect: "/ar/projects" },
  { path: "/ar/about", redirect: "/ar#about" },
  { path: "/ar/contact", name: "ar-contact", component: ContactView, meta: { section: "contact", locale: "ar" } },
  { path: "/ar/projects/:slug", name: "ar-case-study", component: CaseStudyView, props: true, meta: { section: "projects", locale: "ar" } },
  { path: "/ar/archive/:slug", name: "ar-archive-detail", component: VisualArchiveDetailView, props: true, meta: { section: "projects", locale: "ar" } },

  // Localized and default 404 fallback
  { path: "/ar/:pathMatch(.*)*", name: "ar-not-found", component: NotFoundView, meta: { section: "not-found", locale: "ar" } },
  { path: "/:pathMatch(.*)*", name: "not-found", component: NotFoundView, meta: { section: "not-found", locale: "en" } },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  async scrollBehavior(to, from, savedPosition) {
    const toLogical = stripLocalePrefix(to.path);
    const fromLogical = stripLocalePrefix(from.path);

    // Switching language on the same logical page: preserve exact scroll position!
    if (from.matched.length && toLogical === fromLogical && to.hash === from.hash) {
      return false;
    }

    // Returning to /projects when ProjectsView is about to restore originating card anchor
    if (toLogical === "/projects" && projectsViewState.pendingRestore && !to.hash) {
      return false;
    }

    // Initial load of Home without hash starts at top so the hero portrait lands cleanly
    if (!from.matched.length && toLogical === "/" && !to.hash) {
      return { top: 0, left: 0, behavior: "instant" };
    }

    if (!savedPosition && !to.hash) return { top: 0 };
    if (!savedPosition && to.path === from.path && to.hash === from.hash) return false;

    await nextTick();
    if (savedPosition) return savedPosition;

    if (to.hash) {
      let id;
      try {
        id = decodeURIComponent(to.hash.slice(1));
      } catch {
        return { top: 0 };
      }
      // Support legacy #creative-archive alias
      if (id === "creative-archive") id = "brand-visual";
      const element = document.getElementById(id);
      if (element) {
        const header = document.querySelector(".site-header");
        const offset = (header ? header.getBoundingClientRect().height : 72) + 16;
        return { el: element, top: offset, behavior: "auto" };
      }
    }
    return { top: 0 };
  },
});

let handledInitialRootPreference = false;

router.beforeEach((to) => {
  const targetLocale = getLocaleFromPath(to.path);

  // Remember intentional Arabic choice ONLY when arriving fresh at bare root "/" (no explicit locale link)
  if (!handledInitialRootPreference) {
    handledInitialRootPreference = true;
    if (to.path === "/" && !to.hash && !Object.keys(to.query || {}).length) {
      const saved = readStoredLocale();
      if (saved === "ar") {
        applyDocumentLocale("ar");
        return { path: "/ar", replace: true };
      }
    }
  }

  applyDocumentLocale(targetLocale);
  return true;
});

router.afterEach((to, from, failure) => {
  if (failure) return;
  const targetLocale = getLocaleFromPath(to.path);
  applyDocumentLocale(targetLocale);
  applyPageMetadata(to.path, import.meta.env.VITE_SITE_URL || defaultSiteUrl);

  // Move keyboard focus meaningfully on real page changes (never hijack focus on locale toggle)
  const toLogical = stripLocalePrefix(to.path);
  const fromLogical = stripLocalePrefix(from.path);
  if (from.matched.length && toLogical !== fromLogical) {
    nextTick(() => {
      if (to.hash) {
        let id = "";
        try { id = decodeURIComponent(to.hash.slice(1)); } catch { /* noop */ }
        if (id === "creative-archive") id = "brand-visual";
        const targetEl = id ? document.getElementById(id) : null;
        if (targetEl) {
          if (!targetEl.hasAttribute("tabindex")) targetEl.setAttribute("tabindex", "-1");
          targetEl.focus({ preventScroll: true });
          return;
        }
      }
      const mainEl = document.getElementById("main-content");
      if (mainEl) {
        if (!mainEl.hasAttribute("tabindex")) mainEl.setAttribute("tabindex", "-1");
        mainEl.focus({ preventScroll: true });
      }
    });
  }
});

export default router;
