<script setup>
import { RouterLink } from 'vue-router';
import { caseStudyOrder, caseStudies } from '@/data/caseStudies.js';
import ProjectCard from '@/components/shared/ProjectCard.vue';
</script>

<template>
  <section id="work" class="work-list shell">
    <div class="work-list__head">
      <h2 class="h2">Selected work</h2>
      <p class="work-list__intro">Two client projects, one graduation prototype and one exploration. Every project says what it shipped and what it did not.</p>
    </div>
    <div class="work-grid">
      <ProjectCard
        v-for="(id, index) in caseStudyOrder"
        :key="id"
        :study="caseStudies[id]"
        :eager="index < 2"
      />
    </div>
    <p class="work-list__more">
      <RouterLink to="/archive" class="link">Archive: identities, campaigns and visual work</RouterLink>
    </p>
  </section>
</template>

<style scoped>
.work-list__more { margin-top: var(--s-12); }
</style>
