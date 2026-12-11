import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '@/views/HomeView.vue';
import ContactView from '@/views/ContactView.vue';
import WorkView from '@/views/WorkView.vue';
import ArchiveView from '@/views/ArchiveView.vue';
import CaseStudyView from '@/views/CaseStudyView.vue';
import VisualArchiveDetailView from '@/views/VisualArchiveDetailView.vue';
import NotFoundView from '@/views/NotFoundView.vue';
import { nextTick } from 'vue';
import { applyPageMetadata, defaultSiteUrl } from '@/lib/pageMetadata.js';

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: {
      title: 'Marwan Elgammal — UX/UI designer and front-end developer',
      description: 'Portfolio of Marwan Elgammal, UX/UI designer and front-end developer in Ismailia, Egypt. Four case studies in enterprise product design and Vue front-end work.'
    }
  },
  {
    path: '/work',
    name: 'work',
    component: WorkView,
    meta: {
      title: 'Work — Marwan Elgammal',
      description: 'Four case studies: a pharmaceutical CRM, an AI meeting workspace, a live recruitment site and a healthcare booking flow.'
    }
  },
  {
    path: '/work/:slug',
    name: 'case-study',
    component: CaseStudyView,
    props: true
  },
  {
    path: '/archive',
    name: 'archive',
    component: ArchiveView,
    meta: {
      title: 'Archive — Marwan Elgammal',
      description: 'Identities, campaigns and visual work outside the four product case studies.'
    }
  },
  {
    path: '/archive/:slug',
    name: 'archive-detail',
    component: VisualArchiveDetailView,
    props: true
  },
  {
    path: '/contact',
    name: 'contact',
    component: ContactView,
    meta: {
      title: 'Contact — Marwan Elgammal',
      description: 'Email Marwan Elgammal about product design or front-end roles, remote or in Cairo.'
    }
  },
  // Old URLs stay alive so links in already-sent applications keep working.
  { path: '/projects', redirect: to => ({ path: '/work', query: to.query, hash: to.hash }) },
  { path: '/projects/:slug', redirect: to => `/work/${to.params.slug}` },
  { path: '/about', redirect: '/#about' },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: NotFoundView,
    meta: { title: 'Page not found — Marwan Elgammal' }
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  async scrollBehavior(to, from, savedPosition) {
    // Plain page changes are instant: no transition delay, no smooth scroll.
    if (savedPosition) return savedPosition;
    if (to.hash) {
      await nextTick();
      let id;
      try { id = decodeURIComponent(to.hash.slice(1)); } catch { return { top: 0 }; }
      const element = document.getElementById(id);
      if (element) return { el: element, top: 0 };
      return { top: 0 };
    }
    return { top: 0 };
  }
});

router.afterEach((to, from, failure) => {
  if (!failure) applyPageMetadata(to.path, import.meta.env.VITE_SITE_URL || defaultSiteUrl);
});

export default router;
