<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { RouterLink } from 'vue-router';
import { ArrowDown, ArrowUpRight } from 'lucide-vue-next';
import { projects, projectKeys } from '@/data/projects.js';
import { gallery } from '@/data/gallery.js';
import { getPresentation } from '@/data/projectPresentation.js';
import { getLocalizedProjectContent, useI18n } from '@/i18n/index.js';

const { locale, t, lPath, formatNumber } = useI18n();
const stageRef = ref(null);
const scrollP = ref(0);
const tiltX = ref(0);
const tiltY = ref(0);
let rafId = 0;

const totalProjectsCount = computed(() => projectKeys.length + gallery.length);

const reelIds = ['vactives', 'goldera', 'smartmeet'];
const reelCovers = {
  vactives: '/covers/vactives.jpg',
  goldera: '/covers/goldera.jpg',
  smartmeet: '/covers/smartmeet.jpg',
};

const reelItems = computed(() =>
  reelIds.map((id) => {
    const p = projects[id];
    const look = getPresentation(id);
    const localized = getLocalizedProjectContent(p, look, locale.value);
    return {
      id,
      title: localized.name,
      stage: localized.stage,
      cover: reelCovers[id] || p.image,
    };
  })
);

const reelHidden = computed(() => scrollP.value < 0.2);

function updateScroll() {
  rafId = 0;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    scrollP.value = 1;
    return;
  }
  if (
    document.documentElement.classList.contains('is-loader-morphing') &&
    !window.location.hash
  ) {
    scrollP.value = 0;
    return;
  }
  const el = stageRef.value;
  if (!el) return;
  const rect = el.getBoundingClientRect();
  const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
  const raw = -rect.top / scrollable;
  scrollP.value = Math.max(0, Math.min(1, raw));
}

function onScroll() {
  if (!rafId) rafId = requestAnimationFrame(updateScroll);
}

function onPortraitMove(e) {
  if (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !window.matchMedia('(pointer: fine)').matches
  ) {
    return;
  }
  const rect = e.currentTarget.getBoundingClientRect();
  const px = (e.clientX - rect.left) / rect.width - 0.5;
  const py = (e.clientY - rect.top) / rect.height - 0.5;
  tiltX.value = -py * 12;
  tiltY.value = px * 14;
}

function onPortraitLeave() {
  tiltX.value = 0;
  tiltY.value = 0;
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  updateScroll();
});

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll);
  window.removeEventListener('resize', onScroll);
  cancelAnimationFrame(rafId);
});
</script>

<template>
  <!-- Pinned Editorial Scroll Stage: Cover recedes into Z-depth as the dark Showcase Reel rises over it -->
  <section
    ref="stageRef"
    class="hero-scroll-stage relative border-b border-line bg-paper"
    :style="{ '--p': scrollP }"
    :aria-label="t('hero.sectionLabel')"
  >
    <div class="hero-sticky-frame">
      <!-- Subtle Architectural Graph-Paper Grid -->
      <div class="poster-grid-bg pointer-events-none absolute inset-0" aria-hidden="true"></div>

      <!-- LAYER 1: Monumental PORTF[face]LIO Cover (Always LTR composition) -->
      <div class="hero-cover-layer">
        <div class="hero-cover-inner">
          <div data-hero-intro style="--intro-delay: 0ms" class="flex items-center justify-between gap-3 pb-3 font-mono text-[10px] sm:text-[12px] font-bold uppercase tracking-[0.14em] text-ink/75">
            <span>{{ t('hero.kicker') }}</span>
            <bdi dir="ltr" class="text-accent">2026</bdi>
          </div>

          <h1
            dir="ltr"
            class="poster-wordmark m-0 flex items-center justify-center select-none font-sans font-black uppercase text-ink leading-[0.86] tracking-[-0.045em]"
            :aria-label="t('hero.wordmarkAria')"
          >
            <span data-hero-intro style="--intro-delay: 60ms" aria-hidden="true">PORTF</span>
            <span
              class="poster-o-portrait relative inline-flex items-center justify-center mx-[0.015em] -my-[0.1em] shrink-0"
              @pointermove="onPortraitMove"
              @pointerleave="onPortraitLeave"
              data-cursor="action"
            >
              <img
                src="/assets/marwan-portrait-2026.webp"
                :alt="t('hero.portraitAlt')"
                data-hero-portrait
                class="hero-portrait-img w-full h-full object-contain transition-transform duration-300 ease-out"
                :style="{ transform: `perspective(600px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)` }"
                width="320"
                height="320"
                fetchpriority="high"
              />
            </span>
            <span data-hero-intro style="--intro-delay: 120ms" aria-hidden="true">LIO</span>
          </h1>

          <div data-hero-intro style="--intro-delay: 200ms" class="mt-7 sm:mt-10 pt-6 sm:pt-7 border-t border-line flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div>
              <p class="text-[20px] sm:text-[clamp(20px,2.2vw,26px)] font-bold tracking-[-0.025em] leading-[1.3] text-ink max-w-[540px] m-0">
                {{ t('hero.headline') }}
              </p>
              <p class="mt-2 text-[14px] sm:text-[15px] text-muted leading-[1.55] max-w-[500px] m-0">
                {{ t('hero.subline') }}
              </p>
            </div>

            <div class="grid grid-cols-2 sm:flex items-stretch sm:items-center gap-2.5 sm:gap-3 shrink-0">
              <a
                href="#projects"
                data-cursor="action"
                class="motion-press inline-flex items-center justify-center gap-2 min-h-[48px] px-3.5 sm:px-6 py-2.5 rounded-xl bg-accent text-paper font-semibold text-[14px] text-center hover:bg-ink transition-all"
              >
                <span>{{ t('hero.ctaWork') }}</span>
                <ArrowDown class="w-4 h-4 shrink-0" :stroke-width="2" />
              </a>

              <a
                href="/Marwan_Elgammal_CV.pdf"
                download="Marwan_Elgammal_CV.pdf"
                :aria-label="t('nav.downloadResumeFull')"
                data-cursor="action"
                class="motion-press group inline-flex items-center justify-center gap-1.5 min-h-[48px] px-3.5 sm:px-5 py-2.5 rounded-xl border border-line bg-surface font-mono text-[12px] sm:text-[13px] font-bold text-ink text-center hover:border-ink transition-all"
              >
                <span>{{ t('hero.ctaCv') }}</span>
                <ArrowUpRight class="w-3.5 h-3.5 shrink-0 rtl-flip transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" :stroke-width="2.2" />
              </a>
            </div>
          </div>

          <div data-hero-intro style="--intro-delay: 300ms">
            <div class="hero-scroll-hint mt-9 sm:mt-11 flex items-center justify-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-muted" aria-hidden="true">
              <span>{{ t('hero.scrollHint') }}</span>
              <ArrowDown class="w-3.5 h-3.5 text-accent animate-bounce" :stroke-width="2.2" />
            </div>
          </div>
        </div>
      </div>

      <!-- LAYER 2: Rising Dark Showcase Reel Curtain (guarded from keyboard focus while hidden) -->
      <div class="hero-reel-layer" :aria-hidden="reelHidden || undefined">
        <div class="hero-reel-card">
          <div class="flex items-center justify-between gap-3 pb-4 border-b border-paper/15">
            <div>
              <p class="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-paper/60 m-0">
                {{ t('hero.reelKicker') }}
              </p>
              <h2 class="mt-1 text-[20px] sm:text-[26px] font-extrabold tracking-[-0.03em] text-paper m-0">
                {{ t('hero.reelTitle') }}
              </h2>
            </div>
            <RouterLink
              :to="lPath('/projects')"
              :tabindex="reelHidden ? -1 : 0"
              class="motion-press shrink-0 min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-paper text-ink font-mono text-[12px] font-bold tracking-wider"
              data-cursor="action"
            >
              <span>{{ t('hero.reelAllPrefix') }} {{ formatNumber(totalProjectsCount) }}</span>
              <ArrowUpRight class="w-3.5 h-3.5 rtl-flip" :stroke-width="2.2" />
            </RouterLink>
          </div>

          <div class="hero-reel-grid mt-4 sm:mt-5">
            <RouterLink
              v-for="item in reelItems"
              :key="item.id"
              :to="lPath(`/projects/${item.id}`)"
              :tabindex="reelHidden ? -1 : 0"
              class="hero-reel-tile group"
              data-cursor="view"
              :data-cursor-label="t('deck.caseCursor')"
            >
              <div class="aspect-[16/10] rounded-xl overflow-hidden bg-paper/10 border border-paper/10">
                <img
                  :src="item.cover"
                  alt=""
                  aria-hidden="true"
                  class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="eager"
                  decoding="async"
                />
              </div>
              <div class="mt-2.5 flex items-center justify-between gap-2">
                <div class="min-w-0">
                  <p class="text-[14px] sm:text-[15px] font-bold text-paper m-0 truncate">{{ item.title }}</p>
                  <p class="font-mono text-[10px] sm:text-[11px] text-paper/65 m-0">{{ item.stage }}</p>
                </div>
                <span class="w-8 h-8 rounded-lg border border-paper/20 text-paper inline-flex items-center justify-center shrink-0" aria-hidden="true">
                  <ArrowUpRight class="w-3.5 h-3.5 rtl-flip" :stroke-width="2" />
                </span>
              </div>
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-scroll-stage {
  height: 175svh;
}

.hero-sticky-frame {
  position: sticky;
  top: 60px;
  height: calc(100svh - 60px);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.poster-grid-bg {
  background-image:
    linear-gradient(to right, rgba(17, 18, 20, 0.055) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(17, 18, 20, 0.055) 1px, transparent 1px);
  background-size: 36px 36px;
  mask-image: radial-gradient(ellipse 85% 75% at 50% 42%, #000 55%, transparent 100%);
  -webkit-mask-image: radial-gradient(ellipse 85% 75% at 50% 42%, #000 55%, transparent 100%);
}

.hero-cover-layer {
  position: relative;
  z-index: 2;
  width: 100%;
  padding: 0 20px 64px;
  transform:
    scale(calc(1 - var(--p, 0) * 0.14))
    translate3d(0, calc(var(--p, 0) * -42px), 0);
  opacity: calc(1 - var(--p, 0) * 0.92);
  will-change: transform, opacity;
  pointer-events: auto;
}

.hero-cover-inner {
  width: 100%;
  max-width: 1160px;
  margin-inline: auto;
}

.poster-wordmark {
  font-family: "Urbanist", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
  font-size: clamp(42px, 13.8vw, 176px);
  letter-spacing: -0.045em !important;
}

.poster-o-portrait {
  width: 1.08em;
  height: 1.12em;
  filter: drop-shadow(0 10px 18px rgba(17, 18, 20, 0.1));
}

.hero-scroll-hint {
  opacity: calc(1 - var(--p, 0) * 4.5);
}

.hero-reel-layer {
  position: absolute;
  inset: 0;
  z-index: 5;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 16px 64px;
  pointer-events: none;
  transform:
    translate3d(0, calc((1 - var(--p, 0)) * 96%), 0)
    scale(calc(0.9 + var(--p, 0) * 0.1));
  opacity: clamp(0, calc(var(--p, 0) * 1.85), 1);
  will-change: transform, opacity;
}

.hero-reel-card {
  width: 100%;
  max-width: 1160px;
  background: #111214;
  color: #F6F6F4;
  border-radius: 24px;
  padding: 20px 18px 22px;
  box-shadow: 0 28px 64px rgba(17, 18, 20, 0.28);
  border: 1px solid rgba(246, 246, 244, 0.12);
  pointer-events: auto;
}

.hero-reel-grid {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  padding-bottom: 4px;
}
.hero-reel-grid::-webkit-scrollbar {
  display: none;
}

.hero-reel-tile {
  flex: 0 0 78%;
  scroll-snap-align: start;
  text-decoration: none;
  display: block;
}

:global(html.is-loader-morphing .hero-portrait-img) {
  opacity: 0 !important;
}

[data-hero-intro] {
  transition:
    opacity 0.7s cubic-bezier(0.2, 0.8, 0.2, 1) var(--intro-delay, 0ms),
    transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) var(--intro-delay, 0ms);
}

:global(html.is-loader-intro [data-hero-intro]) {
  opacity: 0;
  transform: translate3d(0, 28px, 0);
}

@media (min-width: 768px) {
  .hero-scroll-stage {
    height: 165vh;
  }
  .hero-sticky-frame {
    top: 72px;
    height: calc(100vh - 72px);
  }
  .hero-cover-layer,
  .hero-reel-layer {
    padding: 0 48px;
  }
  .poster-wordmark {
    font-size: clamp(66px, 12.4vw, 176px);
  }
  .hero-reel-card {
    padding: 32px 34px;
  }
  .hero-reel-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 18px;
    overflow: visible;
  }
  .hero-reel-tile {
    flex: auto;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-scroll-stage {
    height: auto;
  }
  .hero-sticky-frame {
    position: static;
    height: auto;
    display: block;
    padding-block: 48px;
  }
  .hero-cover-layer {
    transform: none !important;
    opacity: 1 !important;
    padding-bottom: 32px;
  }
  .hero-reel-layer {
    position: static;
    transform: none !important;
    opacity: 1 !important;
    padding-bottom: 0;
  }
}
</style>
