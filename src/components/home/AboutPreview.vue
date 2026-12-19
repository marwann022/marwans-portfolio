<script setup>
import { RouterLink } from 'vue-router';
</script>
<template>
  <section id="about" class="about-section page-shell">
    <div class="about-copy" data-reveal>
      <p class="section-eyebrow">Background</p>
      <h2 class="section-heading">Trained as an engineer, working in product design.</h2>
      <p>Computer &amp; Control Engineering graduate and ITI UI/UX alumnus. I design with real component boundaries, edge states, and implementation details in mind.</p>
      <RouterLink to="/contact" class="text-link">Get in touch <font-awesome-icon icon="fa-solid fa-arrow-right" /></RouterLink>
    </div>
    <div class="about-experience" data-reveal>
      <div><span>Recent client site</span><h3>VActives Agency</h3><p>UI/UX + Vue 3 Development · 2026</p></div>
      <div><span>Enterprise CRM</span><h3>GolderaPharm</h3><p>UI/UX Design · Jan–May 2026</p></div>
      <a href="/Marwan-Ashraf-uiux%20design-CV.pdf" download="Marwan-Ashraf-uiux design-CV.pdf" class="text-link">Download CV <font-awesome-icon icon="fa-solid fa-arrow-up-right-from-square" /></a>
    </div>
  </section>
</template>
