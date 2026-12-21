<script setup>
import { ref } from 'vue';
import { ArrowDown, ArrowUpRight } from 'lucide-vue-next';

const tiltX = ref(0);
const tiltY = ref(0);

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
</script>

<template>
  <section class="poster-hero relative overflow-hidden border-b border-line bg-paper" aria-label="Introduction">
    <!-- Subtle Architectural Graph-Paper Grid -->
    <div class="poster-grid-bg pointer-events-none absolute inset-0" aria-hidden="true"></div>

    <div class="page-shell relative z-10 pt-6 pb-8 sm:pt-10 sm:pb-12 md:pt-16 md:pb-16">
      <!-- Centered Monumental Poster Lockup -->
      <div class="max-w-[1100px] mx-auto">
        <!-- Top Poster Metadata Bar (aligned tightly to PORTF ... LIO edges) -->
        <div class="flex items-center justify-between gap-3 pb-2 md:pb-3 font-mono text-[10px] sm:text-[12px] font-bold uppercase tracking-[0.12em] sm:tracking-[0.14em] text-ink/80">
          <span class="truncate">Product Designer / Vue Engineer</span>
          <span class="text-accent shrink-0">2026</span>
        </div>

        <!-- Iconic PORTF[Portrait]LIO Display Wordmark -->
        <h1
          class="poster-wordmark m-0 flex items-center justify-center select-none font-sans font-black uppercase text-ink leading-[0.88] tracking-[-0.045em]"
          aria-label="Marwan Elgammal — Product Designer and Vue Engineer Portfolio"
        >
          <span>PORTF</span>
          <span
            class="poster-o-portrait relative inline-flex items-center justify-center mx-[0.02em] -my-[0.12em] shrink-0"
            @pointermove="onPortraitMove"
            @pointerleave="onPortraitLeave"
            data-cursor="action"
          >
            <img
              src="/assets/marwan-portrait-2026.webp"
              alt="Marwan Elgammal illustrated portrait"
              class="w-full h-full object-contain transition-transform duration-300 ease-out"
              :style="{ transform: `perspective(600px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)` }"
              width="320"
              height="320"
              fetchpriority="high"
            />
          </span>
          <span>LIO</span>
        </h1>

        <!-- Editorial Intro & Actions Row -->
        <div class="mt-6 sm:mt-8 md:mt-10 pt-5 sm:pt-7 border-t border-line grid grid-cols-12 gap-y-5 sm:gap-y-6 gap-x-6 items-center">
          <div class="col-span-12 lg:col-span-7">
            <p class="text-[19px] sm:text-[clamp(18px,2.1vw,24px)] font-bold tracking-[-0.02em] leading-[1.35] text-ink m-0">
              Hi, I’m <span class="text-accent">Marwan Elgammal</span> — bridging product design craft and Vue 3 frontend engineering.
            </p>
            <p class="mt-2 text-[15px] leading-[1.6] text-muted font-medium max-w-[560px] m-0">
              Designing multi-role SaaS dashboards, enterprise CRMs, and high-clarity web apps built to ship cleanly from Figma to production.
            </p>
          </div>

          <div class="col-span-12 lg:col-span-5 grid grid-cols-2 sm:flex sm:flex-wrap lg:justify-end items-center gap-2.5 sm:gap-4">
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

        <!-- Bottom Crisp 3-Column Proof Strip -->
        <div class="mt-6 sm:mt-8 grid grid-cols-3 gap-2 sm:gap-3">
          <div class="px-3 py-3 sm:px-4 sm:py-3.5 rounded-xl border border-line bg-surface/90 backdrop-blur-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5">
            <span class="font-mono text-[9.5px] sm:text-[11px] uppercase tracking-wider text-muted">Enterprise UX</span>
            <span class="text-[13px] sm:text-[14px] font-extrabold text-ink leading-tight">50+ Screens</span>
          </div>
          <div class="px-3 py-3 sm:px-4 sm:py-3.5 rounded-xl border border-line bg-surface/90 backdrop-blur-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5">
            <span class="font-mono text-[9.5px] sm:text-[11px] uppercase tracking-wider text-muted">Live Shipped</span>
            <span class="text-[13px] sm:text-[14px] font-extrabold text-ink leading-tight">VActives · Vue</span>
          </div>
          <div class="px-3 py-3 sm:px-4 sm:py-3.5 rounded-xl border border-line bg-surface/90 backdrop-blur-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5">
            <span class="font-mono text-[9.5px] sm:text-[11px] uppercase tracking-wider text-muted">Location</span>
            <span class="text-[13px] sm:text-[14px] font-extrabold text-ink leading-tight">Ismailia · EG</span>
          </div>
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
  font-size: clamp(38px, 11.2vw, 158px);
}

.poster-o-portrait {
  width: 1.02em;
  height: 1.08em;
  filter: drop-shadow(0 10px 18px rgba(17, 18, 20, 0.1));
}
</style>
