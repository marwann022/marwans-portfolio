<script setup>
import { RouterLink } from 'vue-router';
import { flagshipProjects } from '@/data/projects.js';
import ProjectCard from '@/components/shared/ProjectCard.vue';
defineProps({ showHeading: { type: Boolean, default: true }, showArchiveLink: { type: Boolean, default: true } });
</script>
<template>
  <section id="projects" class="work-section page-shell">
    <div v-if="showHeading" class="section-intro" data-reveal>
      <div><p class="section-eyebrow">Selected work</p><h2 class="section-heading">Case studies &amp; shipped sites</h2></div>
      <RouterLink to="/projects" class="text-link">All projects <font-awesome-icon icon="fa-solid fa-arrow-right" /></RouterLink>
    </div>
    <div class="work-grid"><ProjectCard v-for="project in flagshipProjects" :key="project.id" :project="project" /></div>
    <RouterLink v-if="showArchiveLink" to="/projects" class="collection-link" data-reveal>Browse all 10 projects <span>Product design, websites &amp; visual identities</span><font-awesome-icon icon="fa-solid fa-arrow-right" /></RouterLink>
  </section>
</template>
