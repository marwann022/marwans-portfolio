<script setup>
import { computed, nextTick, ref, watch } from 'vue';
import { Check, Maximize2, ChevronDown, ChevronLeft, ChevronRight, ArrowRight, Monitor, Smartphone } from 'lucide-vue-next';
import { getPresentation } from '@/data/projectPresentation.js';
import { useI18n, getLocalizedProjectContent } from '@/i18n/index.js';

const emit = defineEmits(['preview', 'update:selectedScreen']);
const props = defineProps({
  project: { type: Object, required: true },
  selectedScreen: { type: Number, default: 0 },
});

const { t, locale, isRtl } = useI18n();
const baseLook = computed(() => getPresentation(props.project.id));
const localized = computed(() => getLocalizedProjectContent(props.project, baseLook.value, locale.value));

const localizedScreens = computed(() => localized.value?.screens || baseLook.value?.screens || []);

const look = computed(() => ({
  ...(baseLook.value || {}),
  ...(localized.value || {}),
  screens: localizedScreens.value,
}));

const facts = computed(() => localized.value?.facts || props.project.facts || []);
const deliveredSummary = computed(() => localized.value?.delivered || props.project.outcomes.delivered);
const ownership = computed(() => ({
  collaboratedOn: localized.value?.collaboratedOn || props.project.ownershipBreakdown.collaboratedOn,
  outOfScope: localized.value?.outOfScope || props.project.ownershipBreakdown.outOfScope,
}));

const decisions = computed(() => {
  const base = props.project.decisions || [];
  const locDecs = localized.value?.decisions || base;
  return locDecs.map((d, i) => ({
    title: d.title || look.value.takeaways?.[i] || base[i]?.title || '',
    result: d.result || base[i]?.result || '',
    problem: d.problem || base[i]?.problem || '',
    decision: d.decision || base[i]?.decision || '',
    tradeoff: d.tradeoff || base[i]?.tradeoff || '',
  }));
});

const currentScreen = computed(
  () => localizedScreens.value[props.selectedScreen] || localizedScreens.value[0]
);

const isScreenMobile = (screen) =>
  Boolean(look.value.mobile || screen?.mobile || screen?.id === 'mobile');

const isCurrentMobile = computed(() => isScreenMobile(currentScreen.value));

const desktopScreens = computed(() =>
  localizedScreens.value
    .map((screen, originalIndex) => ({ screen, originalIndex }))
    .filter(({ screen }) => !isScreenMobile(screen))
);

const mobileScreens = computed(() =>
  localizedScreens.value
    .map((screen, originalIndex) => ({ screen, originalIndex }))
    .filter(({ screen }) => isScreenMobile(screen))
);

const hasMixedDevices = computed(
  () => desktopScreens.value.length > 0 && mobileScreens.value.length > 0
);

const activeDevice = computed(() => (isCurrentMobile.value ? 'mobile' : 'desktop'));

const displayedEntries = computed(() => {
  if (!hasMixedDevices.value) {
    return localizedScreens.value.map((screen, originalIndex) => ({ screen, originalIndex }));
  }
  return activeDevice.value === 'mobile' ? mobileScreens.value : desktopScreens.value;
});

const displayedPos = computed(() => {
  const idx = displayedEntries.value.findIndex((e) => e.originalIndex === props.selectedScreen);
  return idx >= 0 ? idx : 0;
});

const hasPrev = computed(() => displayedPos.value > 0);
const hasNext = computed(() => displayedPos.value < displayedEntries.value.length - 1);

function switchDevice(mode) {
  if (!hasMixedDevices.value || mode === activeDevice.value) return;
  const targetList = mode === 'mobile' ? mobileScreens.value : desktopScreens.value;
  if (!targetList.length) return;
  const matched = targetList[Math.min(displayedPos.value, targetList.length - 1)];
  selectScreen(matched.originalIndex);
}

const screenAnnouncement = ref('');
const tabsRailRef = ref(null);
const thumbRailRef = ref(null);

function scrollRailToChild(railEl, selector) {
  if (!railEl) return;
  const target = railEl.querySelector(selector);
  if (!target) return;
  const railRect = railEl.getBoundingClientRect();
  const childRect = target.getBoundingClientRect();
  const offset = (childRect.left + childRect.width / 2) - (railRect.left + railRect.width / 2);
  railEl.scrollBy({
    left: offset,
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
  });
}

function selectScreen(index, announce = true) {
  const max = Math.max(0, localizedScreens.value.length - 1);
  const nextIdx = Math.min(Math.max(0, index), max);
  if (nextIdx !== props.selectedScreen) {
    emit('update:selectedScreen', nextIdx);
  }
  if (announce) {
    const scr = localizedScreens.value[nextIdx];
    if (scr) {
      screenAnnouncement.value = t('caseStudy.screenLiveAnnounce', {
        current: nextIdx + 1,
        total: localizedScreens.value.length,
        label: scr.label,
      });
    }
  }
}

watch(
  () => props.selectedScreen,
  async (idx) => {
    await nextTick();
    scrollRailToChild(tabsRailRef.value, `[data-screen-tab="${idx}"]`);
    scrollRailToChild(thumbRailRef.value, `[data-screen-thumb="${idx}"]`);
  }
);

let touchStartX = 0;
let touchStartY = 0;
let multiTouch = false;
let suppressNextClick = false;

function onStageTouchStart(e) {
  if (e.touches.length > 1) {
    multiTouch = true;
    return;
  }
  multiTouch = false;
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
}

function onStageTouchEnd(e) {
  if (multiTouch || !e.changedTouches?.length) return;
  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;
  if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
    suppressNextClick = true;
    window.setTimeout(() => {
      suppressNextClick = false;
    }, 320);
    const forward = isRtl.value ? dx > 0 : dx < 0;
    if (forward) nextScreen();
    else prevScreen();
  }
}

function onStageClick() {
  if (suppressNextClick) return;
  emit('preview', props.selectedScreen);
}

function prevScreen() {
  if (!hasPrev.value) return;
  const target = displayedEntries.value[displayedPos.value - 1];
  if (target) selectScreen(target.originalIndex);
}

function nextScreen() {
  if (!hasNext.value) return;
  const target = displayedEntries.value[displayedPos.value + 1];
  if (target) selectScreen(target.originalIndex);
}
</script>

<template>
  <div class="page-shell pb-16 space-y-10 md:space-y-16">
    <section id="project-problem" class="case-study-anchor scroll-mt-24" data-reveal>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="p-5 sm:p-6 md:p-8 rounded-2xl border border-line bg-surface flex flex-col justify-between">
          <div>
            <span class="font-mono text-[11px] font-bold uppercase tracking-widest text-muted">{{ t('caseStudy.problemKicker') }}</span>
            <p class="mt-3 text-[17px] sm:text-[18px] md:text-[21px] font-bold leading-[1.45] tracking-[-0.02em] text-ink m-0">
              {{ look.brief }}
            </p>
          </div>
          <p v-if="facts?.[0]" class="mt-5 pt-4 border-t border-line font-mono text-xs text-muted m-0">
            <strong class="text-ink">{{ facts[0][0] }}:</strong> {{ facts[0][1] }}
          </p>
        </div>

        <div class="p-5 sm:p-6 md:p-8 rounded-2xl border border-ink bg-ink text-paper flex flex-col justify-between">
          <div>
            <span class="font-mono text-[11px] font-bold uppercase tracking-widest text-paper/65">{{ t('caseStudy.solutionKicker') }}</span>
            <p class="mt-3 text-[17px] sm:text-[18px] md:text-[21px] font-bold leading-[1.45] tracking-[-0.02em] text-paper m-0">
              {{ look.solution }}
            </p>
          </div>
          <p class="mt-5 pt-4 border-t border-paper/15 font-mono text-xs text-paper/80 m-0">
            {{ deliveredSummary }}
          </p>
        </div>
      </div>

      <dl v-if="facts?.length" class="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3 m-0">
        <div
          v-for="fact in facts"
          :key="fact[0] + fact[1]"
          class="px-3.5 py-3 sm:px-4 rounded-xl border border-line bg-surface-2/60"
        >
          <dt class="font-mono text-[10px] uppercase tracking-wider text-muted">{{ fact[0] }}</dt>
          <dd class="mt-0.5 text-[13px] font-bold text-ink m-0">{{ fact[1] }}</dd>
        </div>
      </dl>
    </section>

    <section id="project-screens" class="case-study-anchor scroll-mt-24 space-y-4 sm:space-y-5" data-reveal>
      <div class="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
        <div>
          <p class="font-mono text-[11px] font-bold uppercase tracking-widest text-muted m-0">{{ t('caseStudy.galleryKicker') }}</p>
          <h2 class="mt-1 text-[clamp(24px,3vw,36px)] font-extrabold tracking-[-0.03em] text-ink m-0">
            {{ t('caseStudy.galleryTitle') }}
          </h2>
        </div>
        <div class="flex flex-wrap items-center gap-3">
          <div
            v-if="hasMixedDevices"
            class="inline-flex items-center p-1 rounded-xl border border-line bg-surface-2/80"
            role="group"
            :aria-label="t('caseStudy.screenTabsLabel')"
          >
            <button
              type="button"
              :aria-pressed="activeDevice === 'desktop'"
              :class="[
                'min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer',
                activeDevice === 'desktop'
                  ? 'bg-ink text-paper shadow-sm'
                  : 'text-muted hover:text-ink'
              ]"
              @click="switchDevice('desktop')"
            >
              <Monitor class="w-3.5 h-3.5" :stroke-width="2" />
              <span>{{ t('caseStudy.desktopView') }}</span>
              <span class="font-mono text-[10px] opacity-70">{{ desktopScreens.length }}</span>
            </button>
            <button
              type="button"
              :aria-pressed="activeDevice === 'mobile'"
              :class="[
                'min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer',
                activeDevice === 'mobile'
                  ? 'bg-ink text-paper shadow-sm'
                  : 'text-muted hover:text-ink'
              ]"
              @click="switchDevice('mobile')"
            >
              <Smartphone class="w-3.5 h-3.5" :stroke-width="2" />
              <span>{{ t('caseStudy.mobileView') }}</span>
              <span class="font-mono text-[10px] opacity-70">{{ mobileScreens.length }}</span>
            </button>
          </div>
          <span class="font-mono text-xs text-muted">
            {{ String(displayedPos + 1).padStart(2, '0') }} / {{ String(displayedEntries.length).padStart(2, '0') }}
            <span class="hidden sm:inline"> · {{ t('caseStudy.galleryDesktopHint') }}</span>
            <span class="sm:hidden"> · {{ t('caseStudy.galleryMobileHint') }}</span>
          </span>
        </div>
      </div>

      <p class="sr-only" role="status" aria-live="polite">{{ screenAnnouncement }}</p>

      <div
        ref="tabsRailRef"
        class="flex flex-nowrap sm:flex-wrap gap-2 overflow-x-auto pb-1 -mx-1 px-1 no-scrollbar"
        role="group"
        :aria-label="t('caseStudy.screenTabsLabel')"
      >
        <button
          v-for="(entry, idx) in displayedEntries"
          :key="entry.screen.id"
          type="button"
          :data-screen-tab="entry.originalIndex"
          :aria-pressed="selectedScreen === entry.originalIndex"
          data-cursor="action"
          :class="[
            'shrink-0 min-h-[44px] sm:min-h-[40px] px-4 sm:px-3.5 py-2 rounded-xl sm:rounded-lg text-[13px] font-semibold border transition-all cursor-pointer active:scale-[0.97]',
            selectedScreen === entry.originalIndex
              ? 'bg-ink text-paper border-ink'
              : 'bg-surface text-ink border-line hover:border-line-strong hover:bg-surface-2'
          ]"
          @click="selectScreen(entry.originalIndex)"
        >
          <span class="font-mono text-[11px] opacity-60 me-1.5">{{ String(idx + 1).padStart(2, '0') }}</span>
          <span>{{ entry.screen.label }}</span>
        </button>
      </div>

      <div
        class="rounded-2xl border border-line bg-surface overflow-hidden"
        @touchstart.passive="onStageTouchStart"
        @touchend.passive="onStageTouchEnd"
      >
        <button
          type="button"
          class="group relative w-full block bg-surface-2/70 p-4 sm:p-6 md:p-8 cursor-pointer text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          :aria-label="t('caseStudy.openScreenAria', { label: `${look.name || project.name} — ${currentScreen.label}` })"
          aria-haspopup="dialog"
          data-cursor="view"
          data-cursor-label="ZOOM"
          @click="onStageClick"
        >
          <div
            v-if="isCurrentMobile"
            class="mx-auto w-full max-w-[270px] sm:max-w-[300px] rounded-[34px] border-[7px] border-[#18191c] bg-[#18191c] shadow-xl overflow-hidden transition-transform duration-300 group-hover:scale-[1.01]"
          >
            <div class="h-5 bg-[#18191c] flex items-center justify-center" aria-hidden="true">
              <span class="w-16 h-1.5 rounded-full bg-white/15"></span>
            </div>
            <img
              :src="currentScreen.image"
              :alt="`${look.name || project.name} — ${currentScreen.label}`"
              class="w-full max-h-[520px] sm:max-h-[580px] object-cover object-top block bg-white"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div
            v-else
            class="mx-auto w-full rounded-xl border border-line bg-surface shadow-sm overflow-hidden transition-transform duration-300 group-hover:scale-[1.006]"
          >
            <div class="h-7 px-3 border-b border-line bg-surface-2/90 flex items-center gap-1.5" aria-hidden="true">
              <span class="w-2.5 h-2.5 rounded-full bg-line-strong/80"></span>
              <span class="w-2.5 h-2.5 rounded-full bg-line-strong/80"></span>
              <span class="w-2.5 h-2.5 rounded-full bg-line-strong/80"></span>
            </div>
            <img
              :src="currentScreen.image"
              :alt="`${look.name || project.name} — ${currentScreen.label}`"
              class="w-full max-h-[420px] sm:max-h-[600px] object-contain object-top block bg-surface"
              loading="lazy"
              decoding="async"
            />
          </div>
          <span class="absolute top-3 end-3 sm:top-4 sm:end-4 w-11 h-11 sm:w-9 sm:h-9 rounded-lg bg-ink/85 text-paper inline-flex items-center justify-center backdrop-blur-sm">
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
                class="w-11 h-11 rounded-xl border border-line bg-surface-2 text-ink inline-flex items-center justify-center active:scale-95 transition-transform cursor-pointer disabled:opacity-40 disabled:cursor-default"
                :disabled="!hasPrev"
                :aria-label="t('caseStudy.prevScreen')"
                @click="prevScreen"
              >
                <ChevronLeft class="w-5 h-5 rtl-flip" :stroke-width="2" />
              </button>
              <button
                type="button"
                class="w-11 h-11 rounded-xl border border-line bg-surface-2 text-ink inline-flex items-center justify-center active:scale-95 transition-transform cursor-pointer disabled:opacity-40 disabled:cursor-default"
                :disabled="!hasNext"
                :aria-label="t('caseStudy.nextScreen')"
                @click="nextScreen"
              >
                <ChevronRight class="w-5 h-5 rtl-flip" :stroke-width="2" />
              </button>
            </div>

            <button
              type="button"
              data-primary-action="true"
              class="min-h-[44px] sm:min-h-[36px] px-3.5 sm:px-0 rounded-xl sm:rounded-none border sm:border-0 border-line bg-surface-2 sm:bg-transparent inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-ink sm:text-muted hover:text-ink cursor-pointer active:scale-95 transition-transform"
              @click="$emit('preview', selectedScreen)"
            >
              <span class="sm:hidden">{{ t('caseStudy.fullResShort') }}</span>
              <span class="hidden sm:inline">{{ t('caseStudy.fullRes') }}</span>
              <ArrowRight class="w-3.5 h-3.5 rtl-flip" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref="thumbRailRef"
        class="flex overflow-x-auto snap-x snap-mandatory gap-3 pb-1 no-scrollbar sm:grid sm:grid-cols-3 md:grid-cols-4 sm:overflow-visible"
      >
        <button
          v-for="(entry, idx) in displayedEntries"
          :key="`thumb-${entry.screen.id}`"
          type="button"
          :data-screen-thumb="entry.originalIndex"
          :aria-pressed="selectedScreen === entry.originalIndex"
          data-cursor="action"
          :class="[
            'group shrink-0 w-[68vw] max-w-[230px] sm:w-auto sm:max-w-none snap-start text-start rounded-xl border overflow-hidden bg-surface transition-all cursor-pointer active:scale-[0.98]',
            selectedScreen === entry.originalIndex ? 'border-ink ring-1 ring-ink' : 'border-line hover:border-line-strong'
          ]"
          @click="selectScreen(entry.originalIndex)"
        >
          <div class="aspect-[16/10] bg-surface-2 overflow-hidden flex items-center justify-center">
            <img
              :src="entry.screen.image"
              :alt="entry.screen.label"
              :class="[
                'w-full h-full transition-transform duration-300 group-hover:scale-105',
                isScreenMobile(entry.screen) ? 'object-contain p-1.5' : 'object-cover object-top'
              ]"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div class="px-3 py-2.5 flex items-center justify-between gap-2">
            <span class="text-xs font-bold text-ink truncate">{{ entry.screen.label }}</span>
            <span class="font-mono text-[10px] text-muted shrink-0">{{ String(idx + 1).padStart(2, '0') }}</span>
          </div>
        </button>
      </div>
    </section>

    <section id="project-decisions" class="case-study-anchor scroll-mt-24 grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-6" data-reveal>
      <div id="project-contribution" class="p-6 md:p-7 rounded-2xl border border-line bg-surface flex flex-col justify-between">
        <div>
          <p class="font-mono text-[11px] font-bold uppercase tracking-widest text-muted m-0">{{ t('caseStudy.deliveredKicker') }}</p>
          <h2 class="mt-1.5 text-[24px] font-extrabold tracking-[-0.03em] text-ink m-0">{{ t('caseStudy.contributionTitle') }}</h2>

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
          <summary class="flex items-center justify-between min-h-[44px] cursor-pointer font-mono text-xs font-semibold text-muted hover:text-ink list-none">
            <span>{{ t('caseStudy.scopeToggleShort') }}</span>
            <ChevronDown class="w-4 h-4 transition-transform group-open:rotate-180" />
          </summary>
          <div class="mt-3 space-y-2 text-[13px] leading-relaxed text-muted">
            <p class="m-0"><strong class="text-ink">{{ t('caseStudy.collaboratedOn') }}</strong> {{ ownership.collaboratedOn }}</p>
            <p class="m-0"><strong class="text-ink">{{ t('caseStudy.outOfScope') }}</strong> {{ ownership.outOfScope }}</p>
          </div>
        </details>
      </div>

      <div class="p-6 md:p-7 rounded-2xl border border-line bg-surface">
        <p class="font-mono text-[11px] font-bold uppercase tracking-widest text-muted m-0">{{ t('caseStudy.tradeoffsKicker') }}</p>
        <h2 class="mt-1.5 text-[24px] font-extrabold tracking-[-0.03em] text-ink m-0">{{ t('caseStudy.decisionsTitle') }}</h2>

        <div class="mt-5 divide-y divide-line">
          <article
            v-for="(decision, index) in decisions"
            :key="decision.title + index"
            class="py-4 first:pt-0 last:pb-0"
          >
            <div class="flex items-baseline gap-3">
              <span class="font-mono text-xs font-bold text-accent shrink-0">{{ String(index + 1).padStart(2, '0') }}</span>
              <div class="flex-1 min-w-0">
                <h3 class="text-[16px] font-bold text-ink m-0">{{ decision.title }}</h3>
                <p class="mt-1 text-[14px] leading-relaxed text-muted m-0">{{ decision.result }}</p>

                <details class="mt-2 group">
                  <summary
                    :aria-label="t('caseStudy.readReasoningAria', { title: decision.title })"
                    class="inline-flex items-center gap-1 min-h-[40px] cursor-pointer font-mono text-[11px] font-semibold text-accent hover:underline list-none"
                  >
                    <span>{{ t('caseStudy.readReasoning') }}</span>
                    <ChevronDown class="w-3.5 h-3.5 transition-transform group-open:rotate-180" />
                  </summary>
                  <div class="mt-2 p-3.5 rounded-xl bg-surface-2/80 border border-line space-y-1.5 text-[13px] leading-relaxed text-muted">
                    <p class="m-0"><strong class="text-ink">{{ t('caseStudy.problemLabel') }}</strong> {{ decision.problem }}</p>
                    <p class="m-0"><strong class="text-ink">{{ t('caseStudy.choiceLabel') }}</strong> {{ decision.decision }}</p>
                    <p class="m-0"><strong class="text-ink">{{ t('caseStudy.tradeoffLabel') }}</strong> {{ decision.tradeoff }}</p>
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
