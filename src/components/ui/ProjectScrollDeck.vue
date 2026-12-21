<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { RouterLink } from 'vue-router';
import { ArrowUpRight, ArrowRight } from 'lucide-vue-next';
import { flagshipProjects } from '@/data/projects.js';
import { getPresentation } from '@/data/projectPresentation.js';
import { useScrollFocus } from '@/composables/useScrollFocus.js';

const studioCovers = {
  vactives: '/covers/vactives.jpg',
  goldera: '/covers/goldera.jpg',
  smartmeet: '/covers/smartmeet.jpg',
  wecare: '/covers/wecare.jpg'
};

const items = flagshipProjects.map((project, index) => ({
  project,
  look: getPresentation(project.id),
  cover: studioCovers[project.id] || project.image,
  index
}));

const cardRefs = ref([]);
let rafId = 0;

useScrollFocus(() => cardRefs.value);

function updateStackDepth() {
  rafId = 0;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    cardRefs.value.forEach((el) => {
      if (el) {
        el.style.setProperty('--stack-scale', '1');
        el.style.setProperty('--stack-dim', '0');
      }
    });
    return;
  }
  const vh = window.innerHeight;
  const stickyZone = window.innerWidth < 768 ? 84 : 120;
  cardRefs.value.forEach((el, i) => {
    if (!el || i === items.length - 1) return;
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
  window.addEventListener('resize', onScroll, { passive: true });
  updateStackDepth();
});

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll);
  window.removeEventListener('resize', onScroll);
  cancelAnimationFrame(rafId);
});
</script>

<template>
  <section id="projects" class="deck-section page-shell">
    <header class="section-head" data-reveal>
      <div>
        <p class="section-kicker font-mono">02 — SELECTED WORK</p>
        <h2 class="section-title">Featured Case Studies</h2>
      </div>
      <RouterLink to="/projects" class="inline-link motion-press" data-cursor="action">
        <span>View all 10 projects</span>
        <ArrowRight class="w-4 h-4" :stroke-width="2" />
      </RouterLink>
    </header>

    <div class="scroll-deck">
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
          :to="`/projects/${item.project.id}`"
          class="deck-card-inner"
          :aria-label="`Open ${item.project.name} case study`"
          data-cursor="view"
          data-cursor-label="CASE"
        >
          <span class="deck-spotlight" aria-hidden="true"></span>
          <div class="deck-media">
            <img
              :src="item.cover"
              :alt="`${item.project.name} studio showcase`"
              :loading="idx === 0 ? 'eager' : 'lazy'"
              decoding="async"
            />
          </div>

          <div class="deck-info">
            <div class="deck-top-row font-mono">
              <span>{{ item.project.num }} / 04</span>
              <span>{{ item.look.type }}</span>
            </div>

            <div class="deck-body">
              <h3>{{ item.project.name }}</h3>
              <p class="deck-tagline">{{ item.look.tagline }}</p>
              <p class="deck-summary">{{ item.look.cardHook }}</p>
            </div>

            <dl class="deck-specs">
              <div>
                <dt class="font-mono">ROLE</dt>
                <dd>{{ item.look.role }}</dd>
              </div>
              <div>
                <dt class="font-mono">STAGE</dt>
                <dd>{{ item.look.stage }}</dd>
              </div>
              <div>
                <dt class="font-mono">STACK</dt>
                <dd>{{ item.project.meta.techStack }}</dd>
              </div>
            </dl>

            <div class="deck-cta">
              <span>Read case study</span>
              <span class="deck-cta-icon">
                <ArrowUpRight class="w-4 h-4" :stroke-width="2" />
              </span>
            </div>
          </div>
        </RouterLink>
      </article>
    </div>

    <div class="deck-footer" data-reveal>
      <RouterLink to="/projects" class="archive-banner motion-press" data-cursor="action">
        <div>
          <span class="font-mono archive-banner-kicker">FULL INDEX</span>
          <strong>Explore all 10 projects — Products, Websites &amp; Brand Systems</strong>
        </div>
        <ArrowRight class="w-5 h-5 shrink-0" :stroke-width="2" />
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
/* Keep spotlight in its own layer so .deck-card stays position: sticky
   and .deck-card-inner::after keeps handling the stack-dimming overlay. */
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
