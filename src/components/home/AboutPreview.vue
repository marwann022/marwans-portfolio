<script setup>
import { computed, ref, onMounted, onUnmounted } from 'vue';
import { ArrowRight, Briefcase, Building2, GraduationCap, Code2, Plus } from 'lucide-vue-next';
import { RouterLink } from 'vue-router';
import { projectKeys } from '@/data/projects.js';
import { gallery } from '@/data/gallery.js';
import BaseButton from '@/components/ui/BaseButton.vue';
import AnimatedNumber from '@/components/ui/AnimatedNumber.vue';
import { useI18n } from '@/i18n/index.js';
import { aboutAccordionState } from '@/composables/useViewState.js';

const { t, lPath } = useI18n();

const sectionRef = ref(null);
const inView = ref(false);

const rowMeta = [
  { id: 'franchise212', icon: Building2 },
  { id: 'vactives', icon: Briefcase },
  { id: 'goldera', icon: Building2 },
  { id: 'iti', icon: Code2 },
  { id: 'degree', icon: GraduationCap }
];

const rows = computed(() =>
  rowMeta.map((item) => {
    const m = t(`about.milestones.${item.id}`) || {};
    return {
      ...item,
      period: m.period || '',
      org: m.org || '',
      detail: m.detail || '',
      highlights: Array.isArray(m.highlights) ? m.highlights : [],
      tags: Array.isArray(m.tags) ? m.tags : [],
    };
  })
);

function toggleRow(id) {
  aboutAccordionState.expandedId = aboutAccordionState.expandedId === id ? null : id;
}

let observer = null;
onMounted(() => {
  if (!sectionRef.value || typeof IntersectionObserver === 'undefined') {
    inView.value = true;
    return;
  }
  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        inView.value = true;
        observer?.disconnect();
      }
    },
    { threshold: 0.2 }
  );
  observer.observe(sectionRef.value);
});

onUnmounted(() => observer?.disconnect());
</script>

<template>
  <section id="about" ref="sectionRef" tabindex="-1" class="about-section page-shell">
    <header class="section-head" data-reveal>
      <div>
        <p class="section-kicker font-mono">{{ t('about.kicker') }}</p>
        <h2 class="section-title">{{ t('about.title') }}</h2>
        <div class="mt-3 flex flex-wrap items-center gap-2 font-mono text-[12px] text-muted">
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-line bg-surface">
            <strong class="text-ink"><AnimatedNumber :value="inView ? 50 : 0" suffix="+" /></strong>
            <span>{{ t('about.metricScreens') }}</span>
          </span>
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-line bg-surface">
            <strong class="text-ink"><AnimatedNumber :value="inView ? projectKeys.length + gallery.length : 0" /></strong>
            <span>{{ t('about.metricProjects') }}</span>
          </span>
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-line bg-surface">
            <strong class="text-ink"><AnimatedNumber :value="inView ? rows.length : 0" /></strong>
            <span>{{ t('about.metricMilestones') }}</span>
          </span>
        </div>
      </div>
      <div class="w-full sm:w-auto">
        <BaseButton :to="lPath('/contact')" variant="primary" size="md" class="w-full sm:w-auto min-h-[48px] sm:min-h-[44px]">
          <span>{{ t('about.cta') }}</span>
          <ArrowRight class="w-4 h-4 shrink-0 rtl-flip" :stroke-width="2" />
        </BaseButton>
      </div>
    </header>

    <!-- 04 — Expanding Cards + 07 — Icon Morphing + 12 — Interruptible Spring -->
    <div class="ledger-table" data-reveal>
      <div
        v-for="row in rows"
        :key="row.id"
        class="ledger-expand-item"
        :class="{ 'is-expanded': aboutAccordionState.expandedId === row.id }"
      >
        <button
          :id="`about-trigger-${row.id}`"
          type="button"
          class="ledger-row ledger-row-trigger w-full text-start cursor-pointer min-h-[48px]"
          :aria-expanded="aboutAccordionState.expandedId === row.id"
          :aria-controls="`about-panel-${row.id}`"
          :aria-label="t(aboutAccordionState.expandedId === row.id ? 'about.collapseMilestone' : 'about.expandMilestone', { org: row.org })"
          data-cursor="action"
          @click="toggleRow(row.id)"
        >
          <div class="ledger-icon"><component :is="row.icon" class="w-4 h-4" :stroke-width="1.8" /></div>
          <div class="ledger-period font-mono">{{ row.period }}</div>
          <div class="ledger-org">{{ row.org }}</div>
          <div class="ledger-detail flex items-start justify-between gap-4">
            <span>{{ row.detail }}</span>
            <span
              class="ledger-plus shrink-0 w-7 h-7 rounded-full border border-line bg-surface inline-flex items-center justify-center text-ink"
              :class="{ 'is-open': aboutAccordionState.expandedId === row.id }"
              aria-hidden="true"
            >
              <Plus class="w-3.5 h-3.5" :stroke-width="2.2" />
            </span>
          </div>
        </button>

        <div
          :id="`about-panel-${row.id}`"
          :inert="aboutAccordionState.expandedId !== row.id"
          role="region"
          :aria-labelledby="`about-trigger-${row.id}`"
          class="expand-panel"
          :class="{ 'is-open': aboutAccordionState.expandedId === row.id }"
        >
          <div class="expand-panel-inner">
            <div class="ledger-expanded-body">
              <ul class="m-0 ps-4 space-y-1.5 text-[13.5px] leading-relaxed text-muted">
                <li v-for="(item, idx) in row.highlights" :key="idx">{{ item }}</li>
              </ul>
              <div v-if="row.id === 'franchise212'" class="flex flex-wrap gap-x-6 mt-2">
                <RouterLink class="text-link min-h-[44px]" :to="lPath('/projects/franchise212')">{{ t('relatedWork.website') }}</RouterLink>
                <RouterLink class="text-link min-h-[44px]" :to="lPath('/archive/marketing212')">{{ t('relatedWork.marketing') }}</RouterLink>
              </div>
              <div class="mt-3 flex flex-wrap gap-1.5">
                <span
                  v-for="tag in row.tags"
                  :key="tag"
                  class="font-mono text-[10.5px] font-semibold px-2.5 py-1 rounded-full border border-line bg-paper text-ink/80"
                >
                  {{ tag }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ledger-expand-item {
  border-bottom: 1px solid var(--line, #E4E4E0);
  transition: background-color 0.24s ease;
}

.ledger-expand-item:last-child {
  border-bottom: 0;
}

.ledger-expand-item.is-expanded {
  background: rgba(28, 61, 90, 0.03);
}

.ledger-row-trigger {
  background: transparent;
  border: 0;
  border-bottom: 0 !important;
  transition: background-color 0.2s ease;
}

.ledger-row-trigger:hover {
  background: rgba(17, 18, 20, 0.025);
}

.ledger-plus {
  transition: transform 0.34s var(--spring-snappy), background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.ledger-plus.is-open {
  transform: rotate(45deg);
  background: var(--ink, #111214);
  color: var(--paper, #F6F6F4);
  border-color: var(--ink, #111214);
}

.ledger-expanded-body {
  padding-inline: 20px;
  padding-block: 0 18px;
}

@media (min-width: 768px) {
  .ledger-expanded-body {
    padding-inline-start: 68px;
    padding-inline-end: 24px;
    padding-bottom: 20px;
  }
}
</style>
