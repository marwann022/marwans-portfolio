<script setup>
import { computed, ref } from 'vue';
import CampaignCover from '@/components/shared/CampaignCover.vue';
import { RouterLink } from 'vue-router';
import { ArrowUpRight } from 'lucide-vue-next';
import { getPresentation, archivePresentation } from '@/data/projectPresentation.js';
import { getStudioCover } from '@/data/studioCovers.js';
import { useScrollFocus } from '@/composables/useScrollFocus.js';
import { useI18n, getLocalizedProjectContent, getLocalizedArchiveContent } from '@/i18n/index.js';

const props = defineProps({ project: { type: Object, required: true }, archive: Boolean, eager: Boolean });
const emit = defineEmits(['open']);

const { t, locale, lPath } = useI18n();

const baseLook = computed(() => props.archive ? archivePresentation[props.project.id] : getPresentation(props.project.id));
const look = computed(() => {
  const base = baseLook.value || {};
  const localized = props.archive
    ? getLocalizedArchiveContent(props.project, base, locale.value)
    : getLocalizedProjectContent(props.project, base, locale.value);
  return {
    ...base,
    ...(localized || {}),
  };
});

const coverSrc = computed(() => {
  if (props.archive) return baseLook.value?.cover;
  return getStudioCover(props.project.id) || baseLook.value?.screens?.[0]?.image;
});

const cardTo = computed(() => lPath(`${props.archive ? '/archive' : '/projects'}/${props.project.id}`));
const cardAria = computed(() =>
  t(props.archive ? 'projects.viewArchiveAria' : 'projects.viewProjectAria', { name: look.value.name || props.project.name })
);

const cardRef = ref(null);
useScrollFocus(() => [cardRef.value]);

function handleMove(event) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.matchMedia('(pointer: fine)').matches) return;
  const el = cardRef.value;
  if (!el) return;
  const rect = el.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  const px = x / rect.width;
  const py = y / rect.height;
  el.style.setProperty('--rx', `${((0.5 - py) * 6).toFixed(2)}deg`);
  el.style.setProperty('--ry', `${((px - 0.5) * 7).toFixed(2)}deg`);
  el.style.setProperty('--spot-x', `${x.toFixed(1)}px`);
  el.style.setProperty('--spot-y', `${y.toFixed(1)}px`);
  el.style.setProperty('--spot-opacity', '1');
}

function handleLeave() {
  const el = cardRef.value;
  if (!el) return;
  el.style.setProperty('--rx', '0deg');
  el.style.setProperty('--ry', '0deg');
  el.style.setProperty('--spot-opacity', '0');
}
</script>

<template>
  <article class="work-card" data-reveal>
    <div
      ref="cardRef"
      class="card-3d spotlight-surface"
      @pointermove="handleMove"
      @pointerleave="handleLeave"
    >
      <RouterLink
        :to="cardTo"
        :data-project-card-id="project.id"
        :aria-label="cardAria"
        class="work-card-link"
        data-cursor="view"
        :data-cursor-label="archive ? t('deck.openCursor') : t('deck.caseCursor')"
        @click="emit('open', project.id)"
      >
        <div class="studio-cover-frame">
          <CampaignCover v-if="baseLook.panels" :panels="baseLook.panels" :label="look.type" :eager="eager" />
          <img
            v-else
            :src="coverSrc"
            :alt="`${look.name || project.name} — ${look.type}`"
            :loading="eager ? 'eager' : 'lazy'"
            decoding="async"
          />
          <span class="studio-cover-tag font-mono">{{ look.type }}</span>
        </div>

        <div class="work-card-caption">
          <div class="work-card-copy">
            <div class="work-card-title-row">
              <span v-if="project.num && !archive" class="work-card-num font-mono" aria-hidden="true">{{ project.num }}</span>
              <h3>{{ look.name || project.name }}</h3>
            </div>
            <p class="work-card-meta"><strong>{{ look.role }}</strong> <span aria-hidden="true">·</span> {{ look.stage }}</p>
            <p v-if="look.cardHook" class="work-card-hook">{{ look.cardHook }}</p>
          </div>
          <span class="card-arrow" aria-hidden="true">
            <ArrowUpRight class="w-4 h-4 rtl-flip" :stroke-width="2" />
          </span>
        </div>
      </RouterLink>
    </div>
  </article>
</template>
