<script setup>
import { RouterLink } from 'vue-router';
import { gallery } from '@/data/gallery.js';
import { archivePresentation } from '@/data/projectPresentation.js';
import Shot from '@/components/shared/Shot.vue';
</script>

<template>
  <main class="archive-page shell">
    <header class="archive-head">
      <h1 class="h1">Archive</h1>
      <p>Identities, campaigns and visual work outside the four product case studies. Client and community work, mostly between 2023 and 2025.</p>
    </header>
    <div class="archive-grid">
      <RouterLink
        v-for="item in gallery"
        :key="item.id"
        :to="`/archive/${item.id}`"
        class="archive-item"
      >
        <Shot :image="archivePresentation[item.id].cover" :alt="`${item.name} artwork`" sizes="(max-width: 767px) 92vw, 30vw" />
        <h2 class="archive-item__name">{{ item.name }}</h2>
        <p class="archive-item__line">{{ archivePresentation[item.id].type }}, {{ item.year }}</p>
      </RouterLink>
    </div>
  </main>
</template>
