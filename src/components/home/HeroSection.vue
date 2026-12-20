<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { RouterLink } from 'vue-router';
import { ArrowDown, ArrowUpRight } from 'lucide-vue-next';

const showcaseItems = [
  {
    id: 'vactives',
    num: '01',
    name: 'VActives Agency',
    role: 'UI/UX + Vue 3 Build',
    tag: 'Live Website',
    hook: 'B2B recruitment site built and shipped in production.',
    cover: '/covers/vactives.jpg',
  },
  {
    id: 'goldera',
    num: '02',
    name: 'GolderaPharm CRM',
    role: 'Product UI/UX Design',
    tag: 'Enterprise CRM · ~50 Screens',
    hook: 'Multi-role field sales platform for Managers, Supervisors & Reps.',
    cover: '/covers/goldera.jpg',
  },
  {
    id: 'smartmeet',
    num: '03',
    name: 'SmartMeet Workspace',
    role: 'UI/UX + Frontend',
    tag: 'AI SaaS Prototype',
    hook: 'AI meeting summaries, decisions, and task verification in Vue 3.',
    cover: '/covers/smartmeet.jpg',
  },
  {
    id: 'wecare',
    num: '04',
    name: 'WeCare Health',
    role: 'Mobile Product Design',
    tag: '20+ Mobile Screens',
    hook: 'Doctor discovery and 3-step booking with upfront pricing.',
    cover: '/covers/wecare.jpg',
  },
];

const activeIndex = ref(0);
const isPaused = ref(false);
let cycleTimer = null;

const activeItem = computed(() => showcaseItems[activeIndex.value]);

function selectItem(idx) {
  activeIndex.value = idx;
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  cycleTimer = setInterval(() => {
    if (!isPaused.value) {
      activeIndex.value = (activeIndex.value + 1) % showcaseItems.length;
    }
  }, 4500);
});

onUnmounted(() => {
  if (cycleTimer) clearInterval(cycleTimer);
});
</script>

<template>
  <section class="bg-paper border-b border-line" aria-label="Introduction">
    <div class="page-shell pt-10 pb-12 md:pt-14 md:pb-16">
      <!-- TOP 12-COLUMN EDITORIAL STATEMENT (Zero badges, strict grid lock) -->
      <div class="grid grid-cols-12 gap-y-8 gap-x-6 items-end pb-10 md:pb-12 border-b border-line">
        <!-- Left 7 cols: Monumental 2-Line Editorial Headline -->
        <div class="col-span-12 lg:col-span-7">
          <h1 class="text-[clamp(42px,6.2vw,84px)] font-extrabold tracking-[-0.045em] leading-[0.98] text-ink m-0">
            Designing products<br />
            <span class="text-accent">engineered to ship.</span>
          </h1>
        </div>

        <!-- Right 5 cols: Refined Maker Identity + Single-Accent CTA -->
        <div class="col-span-12 lg:col-span-5 flex flex-col justify-end gap-5">
          <!-- Compact, tasteful portrait signature (never blown up) -->
          <div class="flex items-center gap-3.5">
            <div class="w-12 h-12 rounded-xl border border-line bg-surface overflow-hidden shrink-0 flex items-center justify-center p-1">
              <img
                src="/assets/marwan-portrait-2026.webp"
                alt="Marwan Ashraf Elgammal"
                class="w-full h-full object-contain"
                width="96"
                height="96"
                fetchpriority="high"
              />
            </div>
            <div class="min-w-0">
              <p class="text-[14px] font-bold text-ink leading-tight m-0">Marwan Elgammal</p>
              <p class="font-mono text-[11px] uppercase tracking-wider text-muted mt-0.5 m-0">
                Product Designer · Vue 3 · Cairo
              </p>
            </div>
          </div>

          <p class="text-[15.5px] leading-[1.6] text-muted font-medium m-0 max-w-[440px]">
            Multi-role SaaS dashboards, enterprise CRMs, and high-clarity web apps — crafted from Figma design systems straight to production code.
          </p>

          <div class="flex flex-wrap items-center gap-5 pt-1">
            <a
              href="#projects"
              data-cursor="action"
              class="inline-flex items-center gap-2.5 px-5 py-3 rounded-lg bg-accent text-paper font-semibold text-[14px] hover:bg-ink active:scale-[0.98] transition-all"
            >
              <span>Explore Work</span>
              <ArrowDown class="w-4 h-4" :stroke-width="2" />
            </a>

            <a
              href="/Marwan-Ashraf-uiux%20design-CV.pdf"
              download="Marwan-Ashraf-uiux design-CV.pdf"
              data-cursor="action"
              class="group inline-flex items-center gap-1.5 font-mono text-[12px] font-bold uppercase tracking-[0.1em] text-ink hover:text-accent transition-colors"
            >
              <span>Download Resume</span>
              <ArrowUpRight class="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" :stroke-width="2.2" />
            </a>
          </div>
        </div>
      </div>

      <!-- BOTTOM 12-COLUMN INTERACTIVE WORK STAGE (Above the fold!) -->
      <div
        class="mt-8 md:mt-10 grid grid-cols-12 gap-6 items-stretch"
        @mouseenter="isPaused = true"
        @mouseleave="isPaused = false"
      >
        <!-- Left 4 cols: Interactive Numbered Project Switcher -->
        <div class="col-span-12 lg:col-span-4 flex flex-col justify-between border border-line rounded-2xl bg-surface overflow-hidden">
          <div class="px-5 py-3.5 border-b border-line bg-surface-2/60 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
            <span>Selected Index</span>
            <span>0{{ activeIndex + 1 }} / 0{{ showcaseItems.length }}</span>
          </div>

          <div class="divide-y divide-line flex-1 flex flex-col justify-center">
            <button
              v-for="(item, idx) in showcaseItems"
              :key="item.id"
              type="button"
              data-cursor="action"
              @mouseenter="selectItem(idx)"
              @focus="selectItem(idx)"
              @click="selectItem(idx)"
              :class="[
                'relative w-full text-left px-5 py-4 transition-colors cursor-pointer flex items-start justify-between gap-3',
                activeIndex === idx ? 'bg-surface-2/80' : 'bg-surface hover:bg-surface-2/40'
              ]"
            >
              <!-- Single-accent active vertical bar -->
              <span
                class="absolute left-0 top-0 bottom-0 w-[3px] transition-opacity duration-200 bg-accent"
                :class="activeIndex === idx ? 'opacity-100' : 'opacity-0'"
                aria-hidden="true"
              ></span>

              <div class="flex items-baseline gap-3 min-w-0">
                <span
                  class="font-mono text-[11px] font-bold shrink-0"
                  :class="activeIndex === idx ? 'text-accent' : 'text-muted'"
                >
                  {{ item.num }}
                </span>
                <div class="min-w-0">
                  <span
                    class="block text-[15px] font-bold leading-snug truncate"
                    :class="activeIndex === idx ? 'text-ink' : 'text-ink/75'"
                  >
                    {{ item.name }}
                  </span>
                  <span class="block font-mono text-[11px] text-muted mt-0.5 truncate">
                    {{ item.role }}
                  </span>
                </div>
              </div>

              <ArrowUpRight
                class="w-4 h-4 shrink-0 mt-0.5 transition-all"
                :class="activeIndex === idx ? 'text-accent translate-x-0.5 -translate-y-0.5' : 'text-muted/40'"
                :stroke-width="2"
              />
            </button>
          </div>

          <div class="px-5 py-3 border-t border-line bg-surface-2/40 flex items-center justify-between font-mono text-[11px] text-muted">
            <span>B.Sc. Eng · ITI UI/UX</span>
            <RouterLink to="/projects" class="font-bold text-ink hover:text-accent transition-colors" data-cursor="action">
              All 10 Projects →
            </RouterLink>
          </div>
        </div>

        <!-- Right 8 cols: Full-Bleed Live Studio Mockup Stage -->
        <RouterLink
          :to="`/projects/${activeItem.id}`"
          :aria-label="`Open ${activeItem.name} case study`"
          data-cursor="view"
          data-cursor-label="CASE"
          class="group col-span-12 lg:col-span-8 relative rounded-2xl overflow-hidden border border-line bg-surface-2 flex flex-col justify-between min-h-[280px] sm:min-h-[360px] lg:min-h-[400px]"
        >
          <!-- Cross-fading Studio Mockup Image -->
          <div class="relative flex-1 w-full overflow-hidden">
            <img
              v-for="(item, idx) in showcaseItems"
              :key="`stage-${item.id}`"
              :src="item.cover"
              :alt="`${item.name} studio showcase`"
              :class="[
                'absolute inset-0 w-full h-full object-cover transition-all duration-500 ease-out',
                activeIndex === idx
                  ? 'opacity-100 scale-100 group-hover:scale-[1.02]'
                  : 'opacity-0 scale-[1.03] pointer-events-none'
              ]"
              :loading="idx === 0 ? 'eager' : 'lazy'"
              decoding="async"
            />
          </div>

          <!-- Clean Architectural Bottom Caption Bar -->
          <div class="relative z-10 px-5 py-3.5 bg-surface/95 backdrop-blur-sm border-t border-line flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-3 min-w-0">
              <span class="font-mono text-[11px] font-bold uppercase tracking-wider text-accent shrink-0">
                {{ activeItem.tag }}
              </span>
              <span class="text-line-strong hidden sm:inline" aria-hidden="true">|</span>
              <p class="text-[13.5px] font-medium text-ink truncate m-0 hidden sm:block">
                {{ activeItem.hook }}
              </p>
            </div>
            <span class="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ink group-hover:text-accent transition-colors shrink-0">
              <span>View Case Study</span>
              <ArrowUpRight class="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" :stroke-width="2.2" />
            </span>
          </div>
        </RouterLink>
      </div>
    </div>
  </section>
</template>
