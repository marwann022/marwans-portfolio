<script setup>
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import { ArrowLeft, ArrowUpRight, Maximize2, Layers } from 'lucide-vue-next';
import { getPresentation } from '@/data/projectPresentation.js';
import { getStudioCover } from '@/data/studioCovers.js';
import BaseButton from '@/components/ui/BaseButton.vue';
import { useI18n, getLocalizedProjectContent } from '@/i18n/index.js';

defineEmits(['preview']);
const props = defineProps({
  project: { type: Object, required: true },
  selectedScreen: { type: Number, default: 0 },
});

const { t, locale, lPath } = useI18n();
const baseLook = computed(() => getPresentation(props.project.id));
const localized = computed(() => getLocalizedProjectContent(props.project, baseLook.value, locale.value));

const look = computed(() => ({
  ...(baseLook.value || {}),
  ...(localized.value || {}),
}));

const periodText = computed(() => localized.value?.period || props.project.meta.period);
const roleTitleText = computed(() => localized.value?.roleTitle || props.project.meta.roleTitle);
const studioCover = computed(() => getStudioCover(props.project.id) || baseLook.value?.screens?.[0]?.image);
</script>

<template>
  <section class="page-shell pt-8 pb-8 md:pt-12 md:pb-10">
    <div class="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-line">
      <RouterLink
        :to="lPath('/projects')"
        class="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-muted hover:text-ink transition-colors"
        data-cursor="action"
      >
        <ArrowLeft class="w-4 h-4 rtl-flip" :stroke-width="2" />
        <span>{{ t('caseStudy.allWork') }}</span>
      </RouterLink>
      <span class="font-mono text-xs uppercase tracking-wider text-muted">
        {{ project.num ? `${project.num} · ` : '' }}{{ look.type }} · {{ periodText }}
      </span>
    </div>

    <div class="mt-8 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6 items-end">
      <div>
        <h1 class="text-[clamp(34px,5vw,64px)] font-extrabold tracking-[-0.04em] leading-[1.06] text-ink m-0">
          {{ look.name || project.name }}
        </h1>
        <p class="mt-3 text-[17px] md:text-[20px] leading-[1.55] text-muted font-medium max-w-[660px] m-0">
          {{ look.tagline }}
        </p>
        <RouterLink v-if="project.id === 'franchise212'" class="text-link min-h-[44px] mt-2" :to="lPath('/archive/marketing212')">
          {{ t('relatedWork.marketing') }}
          <ArrowUpRight class="w-4 h-4 rtl-flip" aria-hidden="true" />
        </RouterLink>
      </div>

      <div class="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
        <BaseButton
          v-if="project.liveUrl"
          :href="project.liveUrl"
          target="_blank"
          rel="noopener noreferrer"
          variant="primary"
          size="md"
          class="w-full sm:w-auto min-h-[48px] sm:min-h-[44px]"
        >
          <span>{{ t('caseStudy.visitLive') }}</span>
          <ArrowUpRight class="w-4 h-4 rtl-flip" :stroke-width="2" />
        </BaseButton>
        <BaseButton
          href="#project-screens"
          :variant="project.liveUrl ? 'secondary' : 'primary'"
          size="md"
          class="w-full sm:w-auto min-h-[48px] sm:min-h-[44px]"
        >
          <Layers class="w-4 h-4" :stroke-width="2" />
          <span>{{ t('caseStudy.jumpToDesigns', { count: baseLook.screens.length }) }}</span>
        </BaseButton>
      </div>
    </div>

    <dl class="mt-6 sm:mt-8 grid grid-cols-2 lg:grid-cols-4 border border-line rounded-xl bg-surface overflow-hidden m-0">
      <div class="p-3.5 sm:p-4 md:p-5 border-b lg:border-b-0 border-e border-line">
        <dt class="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-muted">{{ t('caseStudy.role') }}</dt>
        <dd class="mt-1 text-[13.5px] sm:text-[14px] md:text-[15px] font-bold text-ink m-0">{{ roleTitleText }}</dd>
      </div>
      <div class="p-3.5 sm:p-4 md:p-5 border-b lg:border-b-0 lg:border-e border-line">
        <dt class="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-muted">{{ t('caseStudy.status') }}</dt>
        <dd class="mt-1 text-[13.5px] sm:text-[14px] md:text-[15px] font-bold text-ink m-0">{{ look.stage }}</dd>
      </div>
      <div class="p-3.5 sm:p-4 md:p-5 border-e border-line">
        <dt class="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-muted">{{ t('caseStudy.toolsStack') }}</dt>
        <dd class="mt-1 text-[13.5px] sm:text-[14px] md:text-[15px] font-bold text-ink m-0"><bdi dir="ltr">{{ project.meta.techStack }}</bdi></dd>
      </div>
      <div class="p-3.5 sm:p-4 md:p-5">
        <dt class="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-muted">{{ t('caseStudy.screensShown') }}</dt>
        <dd class="mt-1 text-[13.5px] sm:text-[14px] md:text-[15px] font-bold text-ink m-0">
          {{ t('caseStudy.screensCountLabel', { count: baseLook.screens.length }) }}
        </dd>
      </div>
    </dl>

    <button
      type="button"
      class="group relative mt-5 sm:mt-6 w-full block rounded-2xl overflow-hidden border border-line bg-surface-2 cursor-pointer text-start transition-all active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      :aria-label="t('caseStudy.inspectHeroAria', { name: look.name || project.name })"
      aria-haspopup="dialog"
      data-cursor="view"
      data-cursor-label="ZOOM"
      @click="$emit('preview', selectedScreen)"
    >
      <div class="aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden">
        <img
          :src="studioCover"
          :alt="`${look.name || project.name} — ${look.type}`"
          class="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015]"
          loading="eager"
          decoding="async"
        />
      </div>
      <span class="absolute bottom-3 end-3 sm:bottom-4 sm:end-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-ink/90 text-paper font-mono text-[11px] sm:text-xs font-semibold backdrop-blur-sm">
        <Maximize2 class="w-3.5 h-3.5" :stroke-width="2" />
        <span class="sm:hidden">{{ t('caseStudy.tapToZoom') }}</span>
        <span class="hidden sm:inline">{{ t('caseStudy.inspectScreens') }}</span>
      </span>
    </button>
  </section>
</template>
