<script setup>
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import { ArrowRight } from 'lucide-vue-next';
import { useProjectNavigation } from '@/composables/useProjectNavigation.js';
import { getPresentation } from '@/data/projectPresentation.js';
import { getStudioCover } from '@/data/studioCovers.js';
import { useI18n, getLocalizedProjectContent } from '@/i18n/index.js';

const props = defineProps({ currentId: { type: String, required: true } });
const { getNextProject } = useProjectNavigation();
const { t, locale, lPath } = useI18n();

const nextProject = computed(() => getNextProject(props.currentId));
const baseLook = computed(() => getPresentation(nextProject.value.id));
const localized = computed(() => getLocalizedProjectContent(nextProject.value, baseLook.value, locale.value));

const look = computed(() => ({
  ...(baseLook.value || {}),
  ...(localized.value || {}),
}));

const cover = computed(() => getStudioCover(nextProject.value.id) || baseLook.value?.screens?.[0]?.image);
</script>

<template>
  <section class="page-shell pb-20" data-reveal>
    <RouterLink
      :to="lPath(`/projects/${nextProject.id}`)"
      :aria-label="t('caseStudy.nextCaseAria', { name: look.name || nextProject.name })"
      data-primary-action="true"
      class="group grid grid-cols-1 md:grid-cols-[1.15fr_0.85fr] gap-6 items-center p-6 md:p-8 rounded-2xl border border-line bg-surface hover:border-ink transition-all"
      data-cursor="view"
      data-cursor-label="NEXT"
    >
      <div class="space-y-2">
        <p class="font-mono text-[11px] font-bold uppercase tracking-widest text-muted m-0">{{ t('caseStudy.nextCaseStudy') }}</p>
        <h2 class="text-[clamp(26px,3.2vw,40px)] font-extrabold tracking-[-0.03em] text-ink m-0 inline-flex items-center gap-3">
          <span>{{ look.name || nextProject.name }}</span>
          <ArrowRight class="w-6 h-6 transition-transform duration-300 group-hover:translate-x-1.5 text-accent rtl-flip" :stroke-width="2.2" />
        </h2>
        <p class="text-[14px] font-semibold text-muted m-0">{{ look.type }} · {{ look.role }}</p>
        <p class="text-[14px] text-muted max-w-[440px] pt-1 m-0">{{ look.cardHook }}</p>
      </div>

      <div class="aspect-[16/10] rounded-xl overflow-hidden border border-line bg-surface-2">
        <img
          :src="cover"
          :alt="`${look.name || nextProject.name} — ${look.type}`"
          class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          loading="lazy"
          decoding="async"
        />
      </div>
    </RouterLink>
  </section>
</template>
