<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { RouterLink } from 'vue-router';
import { ArrowUpRight, ArrowRight } from 'lucide-vue-next';
import { flagshipProjects, projectKeys } from '@/data/projects.js';
import { gallery } from '@/data/gallery.js';
import { getPresentation } from '@/data/projectPresentation.js';
import { useScrollFocus } from '@/composables/useScrollFocus.js';
import { getLocalizedProjectContent, useI18n } from '@/i18n/index.js';

const { locale, t, lPath, formatNumber } = useI18n();

const studioCovers = {
  vactives: '/covers/vactives.jpg',
  goldera: '/covers/goldera.jpg',
  smartmeet: '/covers/smartmeet.jpg',
  wecare: '/covers/wecare.jpg',
};

const totalProjectsCount = computed(() => projectKeys.length + gallery.length);

const items = computed(() =>
  flagshipProjects.map((project, index) => {
    const look = getPresentation(project.id);
    const localized = getLocalizedProjectContent(project, look, locale.value);
    return {
      project,
      look,
      localized,
      cover: studioCovers[project.id] || project.image,
      index,
    };
  })
);

const deckRef = ref(null);
const cardRefs = ref([]);
const stackDisabled = ref(false);
let rafId = 0;
let resizeObserver = null;

useScrollFocus(() => cardRefs.value);

function resetStackStyles() {
  cardRefs.value.forEach((el) => {
    if (el) {
      el.style.setProperty('--stack-scale', '1');
      el.style.setProperty('--stack-dim', '0');
    }
  });
}

function evaluateStackFit() {
  if (typeof window === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    stackDisabled.value = true;
    resetStackStyles();
    return;
  }

  const header = document.querySelector('.site-header');
  const bottomNav = document.querySelector('.mobile-bottom-nav');
  const headerH = header ? header.getBoundingClientRect().height : 64;
  const bottomH =
    bottomNav && window.getComputedStyle(bottomNav).display !== 'none'
      ? bottomNav.getBoundingClientRect().height
      : 0;
  const stickyGap = window.innerWidth < 768 ? 16 : 36;
  const usableHeight = window.innerHeight - headerH - bottomH - stickyGap;

  // Measure untransformed card heights so sticky stacking never covers a card's details/CTA
  let maxCardHeight = 0;
  for (const el of cardRefs.value) {
    if (el && el.offsetHeight > maxCardHeight) {
      maxCardHeight = el.offsetHeight;
    }
  }

  const fits = maxCardHeight > 0 && maxCardHeight <= usableHeight;
  stackDisabled.value = !fits;
  if (!fits) {
    resetStackStyles();
  } else {
    updateStackDepth();
  }
}

function updateStackDepth() {
  rafId = 0;
  if (stackDisabled.value || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    resetStackStyles();
    return;
  }
  const vh = window.innerHeight;
  const stickyZone = window.innerWidth < 768 ? 84 : 120;
  const count = items.value.length;
  cardRefs.value.forEach((el, i) => {
    if (!el || i === count - 1) return;
    const nextEl = cardRefs.value[i + 1];
    if (!nextEl) return;
    const nextTop = nextEl.getBoundingClientRect().top;
    const progress = Math.max(0, Math.min(1, (vh - nextTop) / Math.max(1, vh - stickyZone)));
    const scale = 1 - progress * (window.innerWidth < 768 ? 0.055 : 0.045);
    const dim = progress * 0.16;
    el.style.setProperty('--stack-scale', scale.toFixed(4));
    el.style.setProperty('--stack-dim', dim.toFixed(3));
  });
}

function onScroll() {
  if (stackDisabled.value) return;
  if (!rafId) rafId = requestAnimationFrame(updateStackDepth);
}

function tiltCard(e, idx) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.matchMedia('(pointer: fine)').matches) return;
  const el = cardRefs.value[idx];
  if (!el) return;
  const r = el.getBoundingClientRect();
  const x = e.clientX - r.left;
  const y = e.clientY - r.top;
  const px = x / r.width;
  const py = y / r.height;
  el.style.setProperty('--tx', `${((0.5 - py) * 4).toFixed(2)}deg`);
  el.style.setProperty('--ty', `${((px - 0.5) * 5).toFixed(2)}deg`);
  el.style.setProperty('--spot-x', `${x.toFixed(1)}px`);
  el.style.setProperty('--spot-y', `${y.toFixed(1)}px`);
  el.style.setProperty('--spot-opacity', '1');
}

function resetTilt(idx) {
  const el = cardRefs.value[idx];
  if (!el) return;
  el.style.setProperty('--tx', '0deg');
  el.style.setProperty('--ty', '0deg');
  el.style.setProperty('--spot-opacity', '0');
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', evaluateStackFit, { passive: true });
  window.addEventListener('orientationchange', evaluateStackFit, { passive: true });

  if (typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver(() => evaluateStackFit());
    if (deckRef.value) resizeObserver.observe(deckRef.value);
    cardRefs.value.forEach((el) => { if (el) resizeObserver.observe(el); });
  }
  if (document.fonts?.ready) {
    document.fonts.ready.then(evaluateStackFit).catch(() => {});
  }
  evaluateStackFit();
});

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll);
  window.removeEventListener('resize', evaluateStackFit);
  window.removeEventListener('orientationchange', evaluateStackFit);
  resizeObserver?.disconnect();
  cancelAnimationFrame(rafId);
});
</script>

<template>
  <section id="projects" class="deck-section page-shell">
    <header class="section-head" data-reveal>
      <div>
        <p class="section-kicker font-mono">{{ t('deck.kicker') }}</p>
        <h2 class="section-title">{{ t('deck.title') }}</h2>
      </div>
      <RouterLink
        :to="lPath('/projects')"
        class="inline-link motion-press min-h-[44px] inline-flex items-center"
        data-cursor="action"
      >
        <span>{{ t('deck.viewAll', { count: formatNumber(totalProjectsCount) }) }}</span>
        <ArrowRight class="w-4 h-4 rtl-flip" :stroke-width="2" />
      </RouterLink>
    </header>

    <div ref="deckRef" class="scroll-deck" :class="{ 'is-unstacked': stackDisabled }">
      <article
        v-for="(item, idx) in items"
        :key="item.project.id"
        :ref="(el) => { if (el) cardRefs[idx] = el; }"
        class="deck-card"
        :style="{ '--stack-index': idx }"
        @pointermove="(e) => tiltCard(e, idx)"
        @pointerleave="() => resetTilt(idx)"
      >
        <RouterLink
          :to="lPath(`/projects/${item.project.id}`)"
          class="deck-card-inner"
          :aria-label="t('deck.openCaseAria', { name: item.localized.name })"
          data-cursor="view"
          :data-cursor-label="t('deck.caseCursor')"
        >
          <span class="deck-spotlight" aria-hidden="true"></span>
          <div class="deck-media">
            <img
              :src="item.cover"
              alt=""
              aria-hidden="true"
              :loading="idx === 0 ? 'eager' : 'lazy'"
              decoding="async"
            />
          </div>

          <div class="deck-info">
            <div class="deck-top-row font-mono">
              <bdi dir="ltr">{{ item.project.num }} / 0{{ items.length }}</bdi>
              <span>{{ item.localized.type }}</span>
            </div>

            <div class="deck-body">
              <h3>{{ item.localized.name }}</h3>
              <p class="deck-tagline">{{ item.localized.tagline }}</p>
              <p class="deck-summary">{{ item.localized.cardHook }}</p>
            </div>

            <dl class="deck-specs">
              <div>
                <dt class="font-mono">{{ t('deck.roleLabel') }}</dt>
                <dd>{{ item.localized.role }}</dd>
              </div>
              <div>
                <dt class="font-mono">{{ t('deck.stageLabel') }}</dt>
                <dd>{{ item.localized.stage }}</dd>
              </div>
              <div>
                <dt class="font-mono">{{ t('deck.stackLabel') }}</dt>
                <dd><bdi dir="ltr">{{ item.localized.techStack }}</bdi></dd>
              </div>
            </dl>

            <div class="deck-cta">
              <span>{{ t('deck.readCaseStudy') }}</span>
              <span class="deck-cta-icon">
                <ArrowUpRight class="w-4 h-4 rtl-flip" :stroke-width="2" />
              </span>
            </div>
          </div>
        </RouterLink>
      </article>
    </div>

    <div class="deck-footer" data-reveal>
      <RouterLink :to="lPath('/projects')" class="archive-banner motion-press" data-cursor="action">
        <div>
          <span class="font-mono archive-banner-kicker">{{ t('deck.fullIndexKicker') }}</span>
          <strong>{{ t('deck.fullIndexTitle', { count: formatNumber(totalProjectsCount) }) }}</strong>
        </div>
        <ArrowRight class="w-5 h-5 shrink-0 rtl-flip" :stroke-width="2" />
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
/* Normal vertical flow fallback whenever a card exceeds the usable viewport height */
.scroll-deck.is-unstacked .deck-card {
  position: static !important;
  top: auto !important;
  transform: none !important;
}

.scroll-deck.is-unstacked .deck-card-inner {
  transform: none !important;
}

.scroll-deck.is-unstacked .deck-card-inner::after {
  opacity: 0 !important;
}

.deck-spotlight {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 3;
  opacity: var(--spot-opacity, 0);
  background: radial-gradient(
    360px circle at var(--spot-x, 50%) var(--spot-y, 50%),
    rgba(28, 61, 90, 0.11),
    rgba(28, 61, 90, 0.03) 42%,
    transparent 70%
  );
  transition: opacity 0.28s ease;
}

@media (prefers-reduced-motion: reduce) {
  .deck-spotlight {
    display: none;
  }
}
</style>
