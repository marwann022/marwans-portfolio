<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { ArrowRight, Briefcase, Building2, GraduationCap, Code2, Plus } from 'lucide-vue-next';
import BaseButton from '@/components/ui/BaseButton.vue';
import AnimatedNumber from '@/components/ui/AnimatedNumber.vue';

const sectionRef = ref(null);
const expandedId = ref(null);
const inView = ref(false);

const rows = [
  {
    id: 'vactives',
    icon: Briefcase,
    period: '2026',
    org: 'VActives Agency',
    detail: 'Product UI/UX Design & Frontend Development — Live B2B recruitment site shipped end-to-end.',
    highlights: [
      'Owned complete Figma visual system, responsive layouts, and interactive conversion flows.',
      'Engineered production frontend with clean component architecture and mobile-first polish.'
    ],
    tags: ['Figma', 'UI/UX', 'Frontend', 'Shipped Live']
  },
  {
    id: 'goldera',
    icon: Building2,
    period: 'JAN–MAY 2026',
    org: 'GolderaPharm',
    detail: 'Product UI/UX Designer — ~50 enterprise CRM screens across Manager, Supervisor, and Medical Rep roles.',
    highlights: [
      'Mapped multi-role field sales workflows, call reporting, and KPI dashboards from scratch.',
      'Built reusable Figma tokens and data-dense table states ready for engineering handoff.'
    ],
    tags: ['Enterprise SaaS', '50+ Screens', 'Design System', 'Role-Based UX']
  },
  {
    id: 'iti',
    icon: Code2,
    period: '2026',
    org: 'Information Technology Institute (ITI)',
    detail: 'UI/UX Development Track — Capstone SmartMeet AI workspace designed in Figma and built into production UI.',
    highlights: [
      'Designed end-to-end AI meeting assistant covering transcription, action items, and calendar sync.',
      'Implemented interactive frontend prototypes with real-time state feedback and clean accessibility.'
    ],
    tags: ['Product Design', 'AI Workspace', 'Frontend UI', 'Capstone']
  },
  {
    id: 'degree',
    icon: GraduationCap,
    period: 'DEGREE',
    org: 'Computer & Control Engineering',
    detail: 'Systems-oriented engineering background supporting structured IA, state modeling, and clean developer handoff.',
    highlights: [
      'Bridges visual craft with engineering constraints across React, Vue, and TailwindCSS.',
      'Thinks in edge states, data models, and maintainable UI primitives rather than static mockups.'
    ],
    tags: ['Systems Thinking', 'React & Vue', 'Clean Handoff']
  }
];

function toggleRow(id) {
  expandedId.value = expandedId.value === id ? null : id;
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
  <section id="about" ref="sectionRef" class="about-section page-shell">
    <header class="section-head" data-reveal>
      <div>
        <p class="section-kicker font-mono">03 — EXPERIENCE &amp; BACKGROUND</p>
        <h2 class="section-title">Engineering foundation, product design focus</h2>
        <div class="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono text-[12px] text-muted">
          <span>
            <strong class="text-ink"><AnimatedNumber :value="inView ? 50 : 0" suffix="+" /></strong> Enterprise Screens
          </span>
          <span aria-hidden="true">·</span>
          <span>
            <strong class="text-ink"><AnimatedNumber :value="inView ? 10 : 0" /></strong> Portfolio Projects
          </span>
          <span aria-hidden="true">·</span>
          <span>
            <strong class="text-ink"><AnimatedNumber :value="inView ? 4 : 0" /></strong> Core Milestones
          </span>
        </div>
      </div>
      <div class="w-full sm:w-auto">
        <BaseButton to="/contact" variant="primary" size="md" class="w-full sm:w-auto min-h-[48px] sm:min-h-0">
          <span>Start a conversation</span>
          <ArrowRight class="w-4 h-4 shrink-0" :stroke-width="2" />
        </BaseButton>
      </div>
    </header>

    <!-- 04 — Expanding Cards + 07 — Icon Morphing + 12 — Interruptible Spring -->
    <div class="ledger-table" data-reveal>
      <div
        v-for="row in rows"
        :key="row.id"
        class="ledger-expand-item"
        :class="{ 'is-expanded': expandedId === row.id }"
      >
        <button
          type="button"
          class="ledger-row ledger-row-trigger w-full text-left cursor-pointer"
          :aria-expanded="expandedId === row.id"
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
              :class="{ 'is-open': expandedId === row.id }"
              aria-hidden="true"
            >
              <Plus class="w-3.5 h-3.5" :stroke-width="2.2" />
            </span>
          </div>
        </button>

        <div class="expand-panel" :class="{ 'is-open': expandedId === row.id }">
          <div class="expand-panel-inner">
            <div class="ledger-expanded-body">
              <ul class="m-0 pl-4 space-y-1.5 text-[13.5px] leading-relaxed text-muted">
                <li v-for="(item, idx) in row.highlights" :key="idx">{{ item }}</li>
              </ul>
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
  padding: 0 20px 18px 20px;
}

@media (min-width: 768px) {
  .ledger-expanded-body {
    padding: 0 24px 20px 68px;
  }
}
</style>
