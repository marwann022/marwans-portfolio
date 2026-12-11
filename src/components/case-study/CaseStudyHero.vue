<script setup>
import { RouterLink } from 'vue-router';
import Shot from '@/components/shared/Shot.vue';

defineProps({ study: { type: Object, required: true } });
defineEmits(['preview']);
</script>

<template>
  <header class="case-head shell">
    <RouterLink to="/work" class="case-back">
      <font-awesome-icon icon="fa-solid fa-arrow-left" aria-hidden="true" /> All work
    </RouterLink>
    <div class="doc-grid">
      <dl class="doc-rail case-meta">
        <div v-for="[label, value] in study.meta" :key="label">
          <dt>{{ label }}</dt>
          <dd>{{ value }}</dd>
        </div>
      </dl>
      <div class="doc-body case-title">
        <h1 class="h1">{{ study.name }}</h1>
        <p>{{ study.oneLine }}</p>
        <p v-if="study.liveUrl" class="case-title__live">
          <a :href="study.liveUrl" class="link link--accent" target="_blank" rel="noopener">
            vactives.com <font-awesome-icon icon="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
          </a>
        </p>
      </div>
    </div>
    <div class="doc-grid case-cover">
      <div class="doc-body">
        <button
          type="button"
          :aria-label="`Open the ${study.name} cover screen at full size`"
          aria-haspopup="dialog"
          @click="$emit('preview', 0)"
        >
          <Shot
            :image="study.cover"
            :alt="`${study.name}: ${study.screens[0].label}`"
            sizes="(max-width: 767px) 92vw, 74vw"
            eager
            transition-name
            :phone="study.mobile"
          />
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.case-title__live { margin-top: var(--s-2); }
</style>
