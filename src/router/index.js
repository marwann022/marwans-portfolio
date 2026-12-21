import { createRouter, createWebHistory } from "vue-router";
import HomeView from "@/views/HomeView.vue";
import { nextTick } from "vue";
import { applyPageMetadata, defaultSiteUrl } from "@/lib/pageMetadata.js";

const routes = [
  {
    path: "/",
    name: "home",
    component: HomeView,
    meta: {
      title: "Marwan Ashraf Elgammal — Product Designer & UI Developer",
      description: "Portfolio of Marwan Ashraf Elgammal — Product Designer & UI Developer specializing in UI/UX design, SaaS design systems, and frontend development."
    }
  },
  {
    path: "/projects",
    name: "projects",
    component: () => import("@/views/ProjectsView.vue"),
    meta: {
      title: "Selected Product Work & Case Studies — Marwan Ashraf Elgammal",
      description: "Explore flagship product design systems including SmartMeet AI workspace, WeCare Healthcare booking, and GolderaPharm enterprise CRM."
    }
  },
  {
    path: "/work",
    redirect: "/projects"
  },
  {
    path: "/about",
    redirect: "/#about"
  },
  {
    path: "/contact",
    name: "contact",
    component: () => import("@/views/ContactView.vue"),
    meta: {
      title: "Contact & Primary Inbox — Marwan Ashraf Elgammal",
      description: "Get in touch with Marwan Ashraf Elgammal for product design, design system architecture, or frontend UI development opportunities."
    }
  },
  {
    path: "/projects/:slug",
    name: "case-study",
    component: () => import("@/views/CaseStudyView.vue"),
    props: true
  },
  {
    path: "/archive/:slug",
    name: "archive-detail",
    component: () => import("@/views/VisualArchiveDetailView.vue"),
    props: true
  },
  {
    path: "/:pathMatch(.*)*",
    name: "not-found",
    component: () => import("@/views/NotFoundView.vue"),
    meta: {
      title: "404 Page Not Found — Marwan Ashraf Elgammal"
    }
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  async scrollBehavior(to, from, savedPosition) {
    // On initial load/reload of the homepage without an anchor hash, start at the top
    // instead of restoring history.state.scroll so the PageLoader portrait morph lands on the hero.
    if (!from.matched.length && to.path === "/" && !to.hash) {
      return { top: 0, left: 0, behavior: "instant" };
    }
    // A plain page change needs no measurement, so it must not wait on the out-in transition.
    if (!savedPosition && !to.hash) return { top: 0 };
    if (!savedPosition && to.path === from.path && to.hash === from.hash) return false;
    await nextTick();
    // The out-in page transition must finish before measuring anchors or restoring scroll.
    if (from.matched.length && to.path !== from.path && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      await new Promise(resolve => setTimeout(resolve, 400));
    }
    if (savedPosition) return savedPosition;
    if (to.path === from.path && to.hash === from.hash) return false;
    if (to.hash) {
      // URL fragments are untrusted; getElementById avoids invalid CSS selectors.
      let id;
      try { id = decodeURIComponent(to.hash.slice(1)); } catch { return { top: 0 }; }
      const element = document.getElementById(id);
      if (element) return { el: element, top: 90 };
    }
    return { top: 0 };
  }
});

router.afterEach((to, from, failure) => {
  if (!failure) applyPageMetadata(to.path, import.meta.env.VITE_SITE_URL || defaultSiteUrl);
});

export default router;
