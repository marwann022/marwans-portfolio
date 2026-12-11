<script setup>
import { RouterLink } from 'vue-router';
</script>

<template>
  <section id="about" class="about shell">
    <div class="doc-grid">
      <h2 class="h3 doc-rail">About</h2>
      <div class="doc-body about__body">
        <p>Computer and Control Engineering graduate from Suez Canal University, 2025, and an alumnus of the ITI UI/UX Development programme. I worked as a UI/UX designer on GolderaPharm, a pharmaceutical CRM, and designed and built the VActives site.</p>
        <p>Before that I was Head of Media at IEEE Suez Canal University, where I ran the branch pages and their reach, and I worked at Cela in 2024.</p>
        <p class="about__links">
          <RouterLink to="/contact" class="link">Contact</RouterLink>
          <a href="/Marwan_Elgammal_CV.pdf" download="Marwan_Elgammal_CV.pdf" class="link">CV (PDF)</a>
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about { padding-bottom: var(--s-24); }
.about__body { display: grid; gap: var(--s-4); }
.about__body p { margin: 0; font-size: var(--fs-body); line-height: 1.65; max-width: 62ch; }
.about__links { display: flex; gap: var(--s-6); padding-top: var(--s-4); }
</style>
