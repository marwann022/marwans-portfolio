<script setup>
import { computed, ref, watch } from 'vue';
import { Check, Maximize2, ChevronDown, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-vue-next';
import { getPresentation } from '@/data/projectPresentation.js';

defineEmits(['preview']);
const props = defineProps({ project: { type: Object, required: true } });
const look = computed(() => getPresentation(props.project.id));
const selectedScreen = ref(0);

watch(
  () => props.project.id,
  () => {
    selectedScreen.value = 0;
  }
);

const currentScreen = computed(() => look.value.screens[selectedScreen.value] || look.value.screens[0]);

// Touch swipe navigation for mobile screens
let touchStartX = 0;
let touchStartY = 0;

function onStageTouchStart(e) {
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
}

function onStageTouchEnd(e) {
  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;
  if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
    if (dx < 0) nextScreen();
    else prevScreen();
  }
}

function prevScreen() {
  const len = look.value.screens.length;
  selectedScreen.value = (selectedScreen.value - 1 + len) % len;
}

function nextScreen() {
  const len = look.value.screens.length;
  selectedScreen.value = (selectedScreen.value + 1) % len;
}
</script>

<template>
  <div class="page-shell pb-16 space-y-10 md:space-y-16">
    <!-- 01 / INSTANT PROBLEM -> SOLUTION SNAPSHOT -->
    <section id="project-problem" class="case-study-anchor scroll-mt-24" data-reveal>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="p-5 sm:p-6 md:p-8 rounded-2xl border border-line bg-surface flex flex-col justify-between">
          <div>
            <span class="font-mono text-[11px] font-bold uppercase tracking-widest text-muted">01 / The Problem</span>
            <p class="mt-3 text-[17px] sm:text-[18px] md:text-[21px] font-bold leading-[1.4] tracking-[-0.02em] text-ink m-0">
              {{ look.brief }}
            </p>
          </div>
          <p v-if="project.facts?.[0]" class="mt-5 pt-4 border-t border-line font-mono text-xs text-muted m-0">
            <strong class="text-ink">{{ project.facts[0][0] }}:</strong> {{ project.facts[0][1] }}
          </p>
        </div>

        <div class="p-5 sm:p-6 md:p-8 rounded-2xl border border-ink bg-ink text-paper flex flex-col justify-between">
          <div>
            <span class="font-mono text-[11px] font-bold uppercase tracking-widest text-paper/65">02 / The Solution</span>
            <p class="mt-3 text-[17px] sm:text-[18px] md:text-[21px] font-bold leading-[1.4] tracking-[-0.02em] text-paper m-0">
              {{ look.solution }}
            </p>
          </div>
          <p class="mt-5 pt-4 border-t border-paper/15 font-mono text-xs text-paper/80 m-0">
            {{ project.outcomes.delivered }}
          </p>
        </div>
      </div>

      <!-- Compact Scope Facts Bar -->
      <dl v-if="project.facts?.length" class="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3 m-0">
        <div
          v-for="fact in project.facts"
          :key="fact[0] + fact[1]"
          class="px-3.5 py-3 sm:px-4 rounded-xl border border-line bg-surface-2/60"
        >
          <dt class="font-mono text-[10px] uppercase tracking-wider text-muted">{{ fact[0] }}</dt>
          <dd class="mt-0.5 text-[13px] font-bold text-ink m-0">{{ fact[1] }}</dd>
        </div>
      </dl>
    </section>

    <!-- 02 / VISUAL-FIRST UI DESIGN GALLERY (SWIPE & THUMB-FRIENDLY) -->
    <section id="project-screens" class="case-study-anchor scroll-mt-24 space-y-4 sm:space-y-5" data-reveal>
      <div class="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
        <div>
          <p class="font-mono text-[11px] font-bold uppercase tracking-widest text-muted m-0">03 / Interface Designs</p>
          <h2 class="mt-1 text-[clamp(24px,3vw,36px)] font-extrabold tracking-[-0.03em] text-ink m-0">
            Actual product screens
          </h2>
        </div>
        <span class="font-mono text-xs text-muted">
          {{ String(selectedScreen + 1).padStart(2, '0') }} / {{ String(look.screens.length).padStart(2, '0') }}
          <span class="hidden sm:inline"> · Click any screen to zoom</span>
          <span class="sm:hidden"> · Swipe or tap to zoom</span>
        </span>
      </div>

      <!-- Screen Switcher Tabs (Single-row horizontal snap scroll on mobile) -->
      <div
        class="flex flex-nowrap sm:flex-wrap gap-2 overflow-x-auto pb-1 -mx-1 px-1 no-scrollbar"
        role="group"
        aria-label="Project screen views"
      >
        <button
          v-for="(screen, index) in look.screens"
          :key="screen.id"
          type="button"
          :aria-pressed="selectedScreen === index"
          data-cursor="action"
          :class="[
            'shrink-0 min-h-[44px] sm:min-h-[38px] px-4 sm:px-3.5 py-2 rounded-xl sm:rounded-lg text-[13px] font-semibold border transition-all cursor-pointer active:scale-[0.97]',
            selectedScreen === index
              ? 'bg-ink text-paper border-ink'
              : 'bg-surface text-ink border-line hover:border-line-strong hover:bg-surface-2'
          ]"
          @click="selectedScreen = index"
        >
          <span class="font-mono text-[11px] opacity-60 mr-1.5">0{{ index + 1 }}</span>
          <span>{{ screen.label }}</span>
        </button>
      </div>

      <!-- Active High-Res Preview Stage (Supports Touch Swipe) -->
      <div
        class="rounded-2xl border border-line bg-surface overflow-hidden"
        @touchstart.passive="onStageTouchStart"
        @touchend.passive="onStageTouchEnd"
      >
        <button
          type="button"
          class="group relative w-full block bg-surface-2/70 p-3 sm:p-6 md:p-8 cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          :aria-label="`Open full-resolution screen: ${project.name} — ${currentScreen.label}`"
          aria-haspopup="dialog"
          data-cursor="view"
          data-cursor-label="ZOOM"
          @click="$emit('preview', selectedScreen)"
        >
          <img
            :src="currentScreen.image"
            :alt="`${project.name} — ${currentScreen.label}`"
            :class="[
              'mx-auto rounded-lg border border-line shadow-sm object-contain transition-transform duration-300 group-hover:scale-[1.008]',
              (look.mobile || currentScreen.id === 'mobile')
                ? 'max-h-[480px] sm:max-h-[600px] w-auto'
                : 'w-full max-h-[420px] sm:max-h-[620px] object-top'
            ]"
            loading="lazy"
            decoding="async"
          />
          <span class="absolute top-3 right-3 sm:top-4 sm:right-4 w-10 h-10 sm:w-9 sm:h-9 rounded-lg bg-ink/85 text-paper inline-flex items-center justify-center backdrop-blur-sm">
            <Maximize2 class="w-4 h-4" :stroke-width="2" />
          </span>
        </button>

        <div class="px-4 py-3.5 sm:px-5 sm:py-4 border-t border-line bg-surface flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 min-w-0">
            <span class="font-mono text-xs font-bold text-accent uppercase shrink-0">{{ currentScreen.label }}</span>
            <span class="hidden sm:inline text-line-strong" aria-hidden="true">|</span>
            <p class="text-[13.5px] sm:text-[14px] font-medium text-ink m-0 leading-snug">{{ currentScreen.caption }}</p>
          </div>

          <div class="flex items-center justify-between sm:justify-end gap-2 shrink-0 pt-1 sm:pt-0 border-t sm:border-t-0 border-line">
            <div class="flex items-center gap-1.5 sm:hidden">
              <button
                type="button"
                class="w-11 h-11 rounded-xl border border-line bg-surface-2 text-ink inline-flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
                aria-label="Previous screen"
                @click="prevScreen"
              >
                <ChevronLeft class="w-5 h-5" :stroke-width="2" />
              </button>
              <button
                type="button"
                class="w-11 h-11 rounded-xl border border-line bg-surface-2 text-ink inline-flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
                aria-label="Next screen"
                @click="nextScreen"
              >
                <ChevronRight class="w-5 h-5" :stroke-width="2" />
              </button>
            </div>

            <button
              type="button"
              class="min-h-[44px] sm:min-h-0 px-3.5 sm:px-0 rounded-xl sm:rounded-none border sm:border-0 border-line bg-surface-2 sm:bg-transparent inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-ink sm:text-muted hover:text-ink cursor-pointer active:scale-95 transition-transform"
              @click="$emit('preview', selectedScreen)"
            >
              <span>Full resolution</span>
              <ArrowRight class="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      <!-- Visual Contact Sheet (Horizontal snap carousel on mobile, grid on desktop) -->
      <div class="flex overflow-x-auto snap-x snap-mandatory gap-3 pb-1 no-scrollbar sm:grid sm:grid-cols-3 md:grid-cols-4 sm:overflow-visible">
        <button
          v-for="(screen, index) in look.screens"
          :key="`thumb-${screen.id}`"
          type="button"
          data-cursor="action"
          :class="[
            'group shrink-0 w-[68vw] max-w-[230px] sm:w-auto sm:max-w-none snap-start text-left rounded-xl border overflow-hidden bg-surface transition-all cursor-pointer active:scale-[0.98]',
            selectedScreen === index ? 'border-ink ring-1 ring-ink' : 'border-line hover:border-line-strong'
          ]"
          @click="selectedScreen = index"
        >
          <div class="aspect-[16/10] bg-surface-2 overflow-hidden">
            <img
              :src="screen.image"
              :alt="screen.label"
              class="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div class="px-3 py-2.5 flex items-center justify-between gap-2">
            <span class="text-xs font-bold text-ink truncate">{{ screen.label }}</span>
            <span class="font-mono text-[10px] text-muted">0{{ index + 1 }}</span>
          </div>
        </button>
      </div>
    </section>

    <!-- 03 / SCANNABLE OWNERSHIP + KEY DECISIONS (2-COLUMN) -->
    <section id="project-decisions" class="case-study-anchor scroll-mt-24 grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-6" data-reveal>
      <!-- Left: What I Owned -->
      <div id="project-contribution" class="p-6 md:p-7 rounded-2xl border border-line bg-surface flex flex-col justify-between">
        <div>
          <p class="font-mono text-[11px] font-bold uppercase tracking-widest text-muted m-0">04 / What I Delivered</p>
          <h2 class="mt-1.5 text-[24px] font-extrabold tracking-[-0.03em] text-ink m-0">My contribution</h2>

          <ul class="mt-5 space-y-3 list-none p-0 m-0">
            <li
              v-for="task in look.contribution"
              :key="task"
              class="flex items-start gap-3 text-[15px] font-semibold text-ink"
            >
              <span class="mt-0.5 w-5 h-5 rounded-md bg-surface-2 border border-line inline-flex items-center justify-center shrink-0 text-accent">
                <Check class="w-3.5 h-3.5" :stroke-width="2.5" />
              </span>
              <span>{{ task }}</span>
            </li>
          </ul>
        </div>

        <details class="mt-6 pt-4 border-t border-line group">
          <summary class="flex items-center justify-between cursor-pointer font-mono text-xs font-semibold text-muted hover:text-ink list-none">
            <span>Scope &amp; team boundaries</span>
            <ChevronDown class="w-4 h-4 transition-transform group-open:rotate-180" />
          </summary>
          <div class="mt-3 space-y-2 text-[13px] leading-relaxed text-muted">
            <p class="m-0"><strong class="text-ink">Collaborated on:</strong> {{ project.ownershipBreakdown.collaboratedOn }}</p>
            <p class="m-0"><strong class="text-ink">Out of scope:</strong> {{ project.ownershipBreakdown.outOfScope }}</p>
          </div>
        </details>
      </div>

      <!-- Right: Key Design Decisions (Short by default, expandable if desired) -->
      <div class="p-6 md:p-7 rounded-2xl border border-line bg-surface">
        <p class="font-mono text-[11px] font-bold uppercase tracking-widest text-muted m-0">05 / Key Tradeoffs</p>
        <h2 class="mt-1.5 text-[24px] font-extrabold tracking-[-0.03em] text-ink m-0">Design decisions</h2>

        <div class="mt-5 divide-y divide-line">
          <article
            v-for="(decision, index) in project.decisions"
            :key="decision.title"
            class="py-4 first:pt-0 last:pb-0"
          >
            <div class="flex items-baseline gap-3">
              <span class="font-mono text-xs font-bold text-accent shrink-0">0{{ index + 1 }}</span>
              <div class="flex-1 min-w-0">
                <h3 class="text-[16px] font-bold text-ink m-0">{{ look.takeaways[index] || decision.title }}</h3>
                <p class="mt-1 text-[14px] leading-relaxed text-muted m-0">{{ decision.result }}</p>

                <details class="mt-2 group">
                  <summary class="inline-flex items-center gap-1 cursor-pointer font-mono text-[11px] font-semibold text-accent hover:underline list-none">
                    <span>Read reasoning &amp; tradeoff</span>
                    <ChevronDown class="w-3.5 h-3.5 transition-transform group-open:rotate-180" />
                  </summary>
                  <div class="mt-2.5 p-3.5 rounded-xl bg-surface-2/80 border border-line space-y-1.5 text-[13px] leading-relaxed text-muted">
                    <p class="m-0"><strong class="text-ink">Problem:</strong> {{ decision.problem }}</p>
                    <p class="m-0"><strong class="text-ink">Choice:</strong> {{ decision.decision }}</p>
                    <p class="m-0"><strong class="text-ink">Tradeoff:</strong> {{ decision.tradeoff }}</p>
                  </div>
                </details>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>
