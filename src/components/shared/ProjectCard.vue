<script setup>
import { computed, ref } from 'vue';
import { RouterLink } from 'vue-router';
import { ArrowUpRight } from 'lucide-vue-next';
import ProjectArtwork from './ProjectArtwork.vue';
import { getPresentation, archivePresentation } from '@/data/projectPresentation.js';

const studioCovers = {
  vactives: '/covers/vactives.jpg',
  goldera: '/covers/goldera.jpg',
  smartmeet: '/covers/smartmeet.jpg',
  wecare: '/covers/wecare.jpg'
};

const props = defineProps({ project: { type: Object, required: true }, archive: Boolean, eager: Boolean });
const look = computed(() => props.archive ? archivePresentation[props.project.id] : getPresentation(props.project.id));
const studioCover = computed(() => !props.archive ? studioCovers[props.project.id] : null);

const cardRef = ref(null);

function handleMove(event) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.matchMedia('(pointer: fine)').matches) return;
  const el = cardRef.value;
  if (!el) return;
  const rect = el.getBoundingClientRect();
  const px = (event.clientX - rect.left) / rect.width;
  const py = (event.clientY - rect.top) / rect.height;
  el.style.setProperty('--rx', `${((0.5 - py) * 6).toFixed(2)}deg`);
  el.style.setProperty('--ry', `${((px - 0.5) * 7).toFixed(2)}deg`);
}

function handleLeave() {
  const el = cardRef.value;
  if (!el) return;
  el.style.setProperty('--rx', '0deg');
  el.style.setProperty('--ry', '0deg');
}
</script>

<template>
  <article class="work-card" data-reveal>
    <div
      ref="cardRef"
      class="card-3d"
      @pointermove="handleMove"
      @pointerleave="handleLeave"
    >
      <RouterLink
        :to="`${archive ? '/archive' : '/projects'}/${project.id}`"
        :aria-label="`View ${project.name} ${archive ? 'visual work' : 'case study'}`"
        class="work-card-link"
        data-cursor="view"
        :data-cursor-label="archive ? 'OPEN' : 'CASE'"
      >
        <div v-if="studioCover" class="studio-cover-frame">
          <img
            :src="studioCover"
            :alt="`${project.name} studio cover`"
            :loading="eager ? 'eager' : 'lazy'"
            decoding="async"
          />
          <span class="studio-cover-tag font-mono">{{ look.type }}</span>
        </div>
        <ProjectArtwork v-else :project="project" :archive="archive" :eager="eager" />

        <div class="work-card-caption">
          <div class="work-card-copy">
            <div class="work-card-title-row">
              <span v-if="project.num && !archive" class="work-card-num font-mono" aria-hidden="true">{{ project.num }}</span>
              <h3>{{ project.name }}</h3>
            </div>
            <p class="work-card-meta"><strong>{{ look.role }}</strong> <span aria-hidden="true">·</span> {{ look.stage }}</p>
            <p v-if="look.cardHook" class="work-card-hook">{{ look.cardHook }}</p>
          </div>
          <span class="card-arrow" aria-hidden="true">
            <ArrowUpRight class="w-4 h-4" :stroke-width="2" />
          </span>
        </div>
      </RouterLink>
    </div>
  </article>
</template>
