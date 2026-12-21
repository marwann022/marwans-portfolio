<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { ArrowDown, ArrowUpRight } from 'lucide-vue-next';

const tiltX = ref(0);
const tiltY = ref(0);
const scrollProgress = ref(0);
let rafId = 0;

function updateHeroScroll() {
  rafId = 0;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    scrollProgress.value = 0;
    return;
  }
  const y = window.scrollY || 0;
  scrollProgress.value = Math.max(0, Math.min(1, y / 380));
}

function onScroll() {
  if (!rafId) rafId = requestAnimationFrame(updateHeroScroll);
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
  updateHeroScroll();
});

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll);
  cancelAnimationFrame(rafId);
});
</script>

<template>
  <section
    class="poster-hero relative overflow-hidden border-b border-line bg-paper"
    :style="{ '--hero-p': scrollProgress }"
    aria-label="Introduction"
  >
    <!-- Subtle Architectural Graph-Paper Grid -->
    <div class="poster-grid-bg pointer-events-none absolute inset-0" aria-hidden="true"></div>

    <div class="page-shell relative z-10 min-h-[calc(100svh-132px)] sm:min-h-0 flex flex-col justify-center py-8 sm:py-14 md:py-20">
      <div class="w-full max-w-[1160px] mx-auto">
        <!-- Minimal Edge-Aligned Metadata -->
        <div class="flex items-center justify-between gap-3 pb-2.5 sm:pb-3 font-mono text-[10px] sm:text-[12px] font-bold uppercase tracking-[0.14em] text-ink/75">
          <span>Product Designer · Vue 3</span>
          <span class="text-accent">2026</span>
        </div>

        <!-- Full-Width Monumental PORTF[Portrait]LIO Lockup with Scroll-Driven Split -->
        <h1
          class="poster-wordmark m-0 flex items-center justify-between sm:justify-center select-none font-sans font-black uppercase text-ink leading-[0.86] tracking-[-0.048em]"
          aria-label="Marwan Elgammal — Product Designer and Vue Engineer Portfolio"
        >
          <span class="word-left inline-block">PORTF</span>
          <span
            class="poster-o-portrait relative inline-flex items-center justify-center mx-[0.01em] sm:mx-[0.02em] -my-[0.12em] shrink-0"
            @pointermove="onPortraitMove"
            @pointerleave="onPortraitLeave"
            data-cursor="action"
          >
            <img
              src="/assets/marwan-portrait-2026.webp"
              alt="Marwan Elgammal illustrated portrait"
              data-hero-portrait
              class="hero-portrait-img w-full h-full object-contain transition-transform duration-300 ease-out"
              :style="{ transform: `perspective(600px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)` }"
              width="320"
              height="320"
              fetchpriority="high"
            />
          </span>
          <span class="word-right inline-block">LIO</span>
        </h1>

        <!-- Single Razor-Sharp Punchline + Direct Actions (Zero Filler) -->
        <div class="hero-lower mt-8 sm:mt-10 md:mt-12 pt-6 sm:pt-7 border-t border-line flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <p class="text-[20px] sm:text-[clamp(20px,2.2vw,26px)] font-bold tracking-[-0.025em] leading-[1.3] text-ink max-w-[540px] m-0">
            Designing SaaS &amp; enterprise products — <span class="text-accent">built to ship in Vue 3.</span>
          </p>

          <div class="grid grid-cols-2 sm:flex items-center gap-2.5 sm:gap-3 shrink-0">
            <a
              href="#projects"
              data-cursor="action"
              class="inline-flex items-center justify-center gap-2 min-h-[50px] sm:min-h-[46px] px-4 sm:px-6 py-3 rounded-xl bg-accent text-paper font-semibold text-[14px] hover:bg-ink active:scale-[0.97] transition-all"
            >
              <span>Selected Work</span>
              <ArrowDown class="w-4 h-4 shrink-0" :stroke-width="2" />
            </a>

            <a
              href="/Marwan_Elgammal_CV.pdf"
              download="Marwan_Elgammal_CV.pdf"
              data-cursor="action"
              class="group inline-flex items-center justify-center gap-1.5 min-h-[50px] sm:min-h-[46px] px-4 py-3 rounded-xl border border-line bg-surface font-mono text-[12px] font-bold uppercase tracking-[0.08em] text-ink hover:border-ink transition-all active:scale-[0.97]"
            >
              <span>Resume PDF</span>
              <ArrowUpRight class="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" :stroke-width="2.2" />
            </a>
          </div>
        </div>

        <!-- Subtle Scroll Cue (Fades out automatically on first scroll) -->
        <div
          class="hero-scroll-cue mt-10 sm:hidden flex items-center justify-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-muted"
          aria-hidden="true"
        >
          <span>Scroll to explore</span>
          <ArrowDown class="w-3.5 h-3.5 text-accent animate-bounce" :stroke-width="2.2" />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.poster-grid-bg {
  background-image:
    linear-gradient(to right, rgba(17, 18, 20, 0.055) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(17, 18, 20, 0.055) 1px, transparent 1px);
  background-size: 36px 36px;
  mask-image: radial-gradient(ellipse 85% 75% at 50% 42%, #000 55%, transparent 100%);
  -webkit-mask-image: radial-gradient(ellipse 85% 75% at 50% 42%, #000 55%, transparent 100%);
}

.poster-wordmark {
  font-size: clamp(46px, 14.3vw, 174px);
}

.word-left {
  transform: translate3d(calc(var(--hero-p, 0) * -28px), 0, 0);
  will-change: transform;
}

.word-right {
  transform: translate3d(calc(var(--hero-p, 0) * 28px), 0, 0);
  will-change: transform;
}

.poster-o-portrait {
  width: 1.04em;
  height: 1.1em;
  filter: drop-shadow(0 10px 18px rgba(17, 18, 20, 0.1));
  transform: scale(calc(1 + var(--hero-p, 0) * 0.12)) rotate(calc(var(--hero-p, 0) * 5deg));
  will-change: transform;
}

.hero-lower {
  transform: translate3d(0, calc(var(--hero-p, 0) * -14px), 0);
  opacity: calc(1 - var(--hero-p, 0) * 0.35);
  will-change: transform, opacity;
}

.hero-scroll-cue {
  opacity: calc(1 - var(--hero-p, 0) * 4);
  transition: opacity 0.2s ease;
}

/* Hide hero portrait while the loader is FLIP-morphing into its exact spot */
:global(html.is-loader-morphing) .hero-portrait-img {
  opacity: 0 !important;
}

@media (min-width: 640px) {
  .poster-wordmark {
    font-size: clamp(62px, 12.2vw, 174px);
  }
}
</style>
