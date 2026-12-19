<script setup>
import { RouterLink } from 'vue-router';
import { ArrowRight } from 'lucide-vue-next';
import { flagshipProjects } from '@/data/projects.js';
import ProjectCard from '@/components/shared/ProjectCard.vue';
defineProps({ showHeading: { type: Boolean, default: true }, showArchiveLink: { type: Boolean, default: true } });
</script>
<template>
  <section id="projects" class="work-section page-shell">
    <div v-if="showHeading" class="section-intro" data-reveal>
      <div>
        <p class="section-eyebrow">Selected work</p>
        <h2 class="section-heading">Case studies &amp; shipped sites</h2>
      </div>
      <RouterLink to="/projects" class="text-link">
        <span>All projects</span>
        <ArrowRight class="w-4 h-4" :stroke-width="2" />
      </RouterLink>
    </div>
    <div class="work-grid">
      <ProjectCard v-for="project in flagshipProjects" :key="project.id" :project="project" />
    </div>
    <RouterLink v-if="showArchiveLink" to="/projects" class="collection-link" data-reveal>
      <span>Browse all 10 projects</span>
      <span class="collection-link-sub">Product design, websites &amp; visual identities</span>
      <ArrowRight class="w-4 h-4" :stroke-width="2" />
    </RouterLink>
  </section>
</template>
