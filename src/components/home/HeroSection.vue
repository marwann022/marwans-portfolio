<script setup>
import { ref } from 'vue';
import { ArrowDown, ArrowUpRight } from 'lucide-vue-next';

const heroRef = ref(null);
const px = ref(0);
const py = ref(0);

function onPointerMove(e) {
  if (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !window.matchMedia('(pointer: fine)').matches
  ) {
    return;
  }
  const el = heroRef.value;
  if (!el) return;
  const rect = el.getBoundingClientRect();
  px.value = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
  py.value = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
}

function onPointerLeave() {
  px.value = 0;
  py.value = 0;
}
</script>

<template>
  <section
    ref="heroRef"
    class="editorial-hero relative overflow-hidden border-b border-line bg-paper"
    aria-label="Introduction"
    @pointermove="onPointerMove"
    @pointerleave="onPointerLeave"
  >
    <!-- Subtle Architectural 12-Column Grid Lines (ultra-low contrast) -->
    <div class="pointer-events-none absolute inset-0 page-shell hidden lg:grid grid-cols-12 gap-6 opacity-[0.35]" aria-hidden="true">
      <div v-for="n in 12" :key="n" class="border-x border-line/40 h-full"></div>
    </div>

    <div class="page-shell relative min-h-[calc(100vh-84px)] max-h-[880px] flex flex-col justify-between pt-8 pb-8 md:pt-12 md:pb-10">
      <!-- LAYER 1 (z-10): Giant Monumental Identity Wordmark passing BEHIND the portrait -->
      <div class="relative pt-4 md:pt-8 select-none">
        <span
          class="hero-wordmark block font-sans font-light uppercase text-ink leading-[0.84] tracking-[0.04em] relative z-10 pointer-events-none"
          aria-hidden="true"
        >
          MARWAN
        </span>

        <!-- LAYER 2 (z-20): Free-standing Portrait Cutout (NO card, full hero height on right) -->
        <div
          class="hero-portrait-layer pointer-events-none hidden md:flex items-end justify-end absolute top-[-18px] right-0 lg:right-2 bottom-[-190px] lg:bottom-[-220px] w-[46%] lg:w-[44%] z-20"
        >
          <img
            src="/assets/marwan-portrait-cutout.png"
            alt="Marwan Ashraf Elgammal portrait"
            class="hero-portrait-img max-h-[540px] lg:max-h-[630px] w-auto object-contain object-bottom transition-transform duration-300 ease-out"
            :style="{ transform: `translate3d(${px * -0.6}px, ${py * -0.4}px, 0)` }"
            width="626"
            height="838"
            fetchpriority="high"
          />
        </div>
      </div>

      <!-- LAYER 3 (z-30): Strict 12-Column Left-Aligned Message + Details + Single-Accent CTA -->
      <div class="relative z-30 grid grid-cols-12 gap-6 items-end mt-6 md:mt-8">
        <div class="col-span-12 md:col-span-7 lg:col-span-6 space-y-6">
          <!-- Mobile-only free-standing portrait (no card) -->
          <div class="flex md:hidden justify-center -mt-4 mb-2">
            <img
              src="/assets/marwan-portrait-cutout.png"
              alt="Marwan Ashraf Elgammal portrait"
              class="h-[230px] w-auto object-contain"
              width="626"
              height="838"
              fetchpriority="high"
            />
          </div>

          <!-- Message (Clear hierarchy below monumental identity) -->
          <h1 class="text-[clamp(28px,3.6vw,48px)] font-extrabold tracking-[-0.035em] leading-[1.08] text-ink m-0">
            Product Designer &amp; Vue Engineer.
          </h1>

          <!-- Details (Comfortable reading measure, aligned to left grid edge) -->
          <p class="text-[16px] md:text-[17px] leading-[1.6] text-muted font-medium max-w-[440px] m-0">
            Designing complex SaaS, multi-role CRM, and healthcare products — engineered cleanly from Figma systems to production Vue 3 code.
          </p>

          <!-- Single-Accent Primary CTA + Minimal Uppercase Secondary Link -->
          <div class="pt-1 flex flex-wrap items-center gap-6">
            <a
              href="#projects"
              data-cursor="action"
              class="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-none bg-accent text-paper font-semibold text-[14px] tracking-[0.01em] hover:bg-ink active:scale-[0.98] transition-all"
            >
              <span>Explore Work</span>
              <ArrowDown class="w-4 h-4" :stroke-width="2" />
            </a>

            <a
              href="/Marwan-Ashraf-uiux%20design-CV.pdf"
              download="Marwan-Ashraf-uiux design-CV.pdf"
              data-cursor="action"
              class="group inline-flex items-center gap-1.5 font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-ink hover:text-accent transition-colors py-2"
            >
              <span>Download Resume</span>
              <ArrowUpRight class="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" :stroke-width="2.2" />
            </a>
          </div>
        </div>
      </div>

      <!-- Bottom Aligned 12-Column Metadata Strip (Strict Grid Lock) -->
      <div class="relative z-30 mt-10 md:mt-14 pt-5 border-t border-line grid grid-cols-12 gap-y-4 gap-x-6 items-end">
        <div class="col-span-6 sm:col-span-4 lg:col-span-3">
          <span class="block font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Recent Work</span>
          <span class="block mt-1 text-[13px] sm:text-[14px] font-bold text-ink">VActives · GolderaPharm</span>
        </div>

        <div class="col-span-6 sm:col-span-4 lg:col-span-3">
          <span class="block font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Core Focus</span>
          <span class="block mt-1 text-[13px] sm:text-[14px] font-bold text-ink">SaaS · CRM · Vue 3</span>
        </div>

        <div class="col-span-6 sm:col-span-4 lg:col-span-3">
          <span class="block font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Location</span>
          <span class="block mt-1 text-[13px] sm:text-[14px] font-bold text-ink">Cairo, Egypt · Remote</span>
        </div>

        <div class="col-span-6 lg:col-span-3 hidden lg:flex justify-end">
          <span class="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            30.04° N · 31.23° E
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-wordmark {
  font-size: clamp(64px, 13.6vw, 198px);
  margin-left: -0.04em;
  background: linear-gradient(95deg, #111214 0%, #111214 58%, #1C3D5A 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-portrait-img {
  filter: drop-shadow(0 18px 28px rgba(17, 18, 20, 0.08));
}

@media (max-width: 767px) {
  .hero-wordmark {
    font-size: clamp(56px, 18.5vw, 96px);
    text-align: center;
    margin-left: 0;
  }
}
</style>
