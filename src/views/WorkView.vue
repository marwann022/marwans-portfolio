<script setup>
import { RouterLink } from 'vue-router';
import { caseStudyOrder, caseStudies } from '@/data/caseStudies.js';
import ProjectCard from '@/components/shared/ProjectCard.vue';
</script>

<template>
  <main class="work-index shell">
    <header class="work-index__head">
      <h1 class="h1">Work</h1>
      <p class="t-lead">Four projects. I am looking for product design or front-end work, remote or in Cairo, where the interface has to survive real data and real constraints.</p>
    </header>
    <div class="work-grid">
      <ProjectCard
        v-for="(id, index) in caseStudyOrder"
        :key="id"
        :study="caseStudies[id]"
        :eager="index < 2"
      />
    </div>
    <p class="work-index__more">
      <RouterLink to="/archive" class="link">Archive: identities, campaigns and visual work</RouterLink>
    </p>
  </main>
</template>

<style scoped>
.work-index { padding-block: var(--s-24) var(--s-32); }
.work-index__head { display: grid; gap: var(--s-6); max-width: 62ch; margin-bottom: var(--s-16); }
.work-index__more { margin-top: var(--s-12); }
</style>
