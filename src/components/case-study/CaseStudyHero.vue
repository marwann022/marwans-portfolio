<script setup>
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import { ArrowLeft, ArrowUpRight, Maximize2, Layers } from 'lucide-vue-next';
import { getPresentation } from '@/data/projectPresentation.js';
import { getStudioCover } from '@/data/studioCovers.js';
import BaseButton from '@/components/ui/BaseButton.vue';

defineEmits(['preview']);
const props = defineProps({ project: { type: Object, required: true } });
const look = computed(() => getPresentation(props.project.id));
const studioCover = computed(() => getStudioCover(props.project.id) || look.value?.screens?.[0]?.image);
</script>

<template>
  <section class="page-shell pt-8 pb-8 md:pt-12 md:pb-10">
    <!-- Top Breadcrumb Bar -->
    <div class="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-line">
      <RouterLink
        to="/projects"
        class="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-ink transition-colors"
        data-cursor="action"
      >
        <ArrowLeft class="w-4 h-4" :stroke-width="2" />
        <span>All Work</span>
      </RouterLink>
      <span class="font-mono text-xs uppercase tracking-wider text-muted">
        {{ project.num ? `${project.num} · ` : '' }}{{ look.type }} · {{ project.meta.period }}
      </span>
    </div>

    <!-- Title + Direct Action Row -->
    <div class="mt-8 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6 items-end">
      <div>
        <h1 class="text-[clamp(36px,5vw,64px)] font-extrabold tracking-[-0.04em] leading-[1.03] text-ink m-0">
          {{ project.name }}
        </h1>
        <p class="mt-3 text-[18px] md:text-[20px] leading-[1.5] text-muted font-medium max-w-[660px] m-0">
          {{ look.tagline }}
        </p>
      </div>

      <div class="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
        <BaseButton
          v-if="project.liveUrl"
          :href="project.liveUrl"
          target="_blank"
          rel="noopener noreferrer"
          variant="primary"
          size="md"
          class="w-full sm:w-auto min-h-[48px] sm:min-h-0"
        >
          <span>Visit Live Site</span>
          <ArrowUpRight class="w-4 h-4" :stroke-width="2" />
        </BaseButton>
        <BaseButton
          href="#project-screens"
          :variant="project.liveUrl ? 'secondary' : 'primary'"
          size="md"
          class="w-full sm:w-auto min-h-[48px] sm:min-h-0"
        >
          <Layers class="w-4 h-4" :stroke-width="2" />
          <span>Jump to Designs ({{ look.screens.length }})</span>
        </BaseButton>
      </div>
    </div>

    <!-- 4-Column Recruiter Spec Strip -->
    <dl class="mt-6 sm:mt-8 grid grid-cols-2 lg:grid-cols-4 border border-line rounded-xl bg-surface overflow-hidden m-0">
      <div class="p-3.5 sm:p-4 md:p-5 border-b lg:border-b-0 border-r border-line">
        <dt class="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-muted">Role</dt>
        <dd class="mt-1 text-[13.5px] sm:text-[14px] md:text-[15px] font-bold text-ink m-0">{{ project.meta.roleTitle }}</dd>
      </div>
      <div class="p-3.5 sm:p-4 md:p-5 border-b lg:border-b-0 lg:border-r border-line">
        <dt class="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-muted">Status</dt>
        <dd class="mt-1 text-[13.5px] sm:text-[14px] md:text-[15px] font-bold text-ink m-0">{{ look.stage }}</dd>
      </div>
      <div class="p-3.5 sm:p-4 md:p-5 border-r border-line">
        <dt class="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-muted">Tools &amp; Stack</dt>
        <dd class="mt-1 text-[13.5px] sm:text-[14px] md:text-[15px] font-bold text-ink m-0">{{ project.meta.techStack }}</dd>
      </div>
      <div class="p-3.5 sm:p-4 md:p-5">
        <dt class="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-muted">Screens Included</dt>
        <dd class="mt-1 text-[13.5px] sm:text-[14px] md:text-[15px] font-bold text-ink m-0">{{ look.screens.length }} UI Views</dd>
      </div>
    </dl>

    <!-- Studio Mockup Hero Visual -->
    <button
      type="button"
      class="group relative mt-5 sm:mt-6 w-full block rounded-2xl overflow-hidden border border-line bg-surface-2 cursor-pointer text-left transition-all active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      :aria-label="`Inspect ${project.name} full-resolution screens`"
      aria-haspopup="dialog"
      data-cursor="view"
      data-cursor-label="ZOOM"
      @click="$emit('preview', 0)"
    >
      <div class="aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden">
        <img
          :src="studioCover"
          :alt="`${project.name} studio showcase`"
          class="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015]"
          loading="eager"
          decoding="async"
        />
      </div>
      <span class="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-ink/90 text-paper font-mono text-[11px] sm:text-xs font-semibold backdrop-blur-sm">
        <Maximize2 class="w-3.5 h-3.5" :stroke-width="2" />
        <span class="sm:hidden">Tap to Zoom</span>
        <span class="hidden sm:inline">Inspect UI Screens</span>
      </span>
    </button>
  </section>
</template>
