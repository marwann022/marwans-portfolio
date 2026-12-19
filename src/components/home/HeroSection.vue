<script setup>
import { ref } from 'vue';
const portrait = ref(null);
function movePortrait(event) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.matchMedia('(pointer: fine)').matches) return;
  const box = event.currentTarget.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width - .5;
  portrait.value?.style.setProperty('--portrait-turn', `${x * 5}deg`);
}
function resetPortrait() { portrait.value?.style.setProperty('--portrait-turn', '0deg'); }
</script>
<template>
  <section class="home-hero page-shell">
    <div class="hero-intro">
      <p class="section-eyebrow hero-person">Marwan Ashraf Elgammal <span>Product &amp; UI/UX Designer · Cairo, Egypt</span></p>
      <h1 class="hero-title"><span>I design SaaS &amp; healthcare products</span><em>and build them in Vue.</em></h1>
      <p class="hero-description">Focused on dashboards, multi-role systems, and booking flows that hold up when real engineers ship them.</p>
      <div class="hero-actions">
        <a href="#projects" class="pill-link">View selected work <font-awesome-icon icon="fa-solid fa-arrow-down" /></a>
        <a href="/Marwan-Ashraf-uiux%20design-CV.pdf" download="Marwan-Ashraf-uiux design-CV.pdf" class="pill-link-ghost">Download CV <font-awesome-icon icon="fa-solid fa-arrow-up-right-from-square" /></a>
      </div>
      <div class="hero-capabilities"><span>Product design</span><span>Design systems</span><span>Vue 3 &amp; Tailwind</span><span>Available worldwide</span></div>
    </div>
    <div ref="portrait" class="hero-portrait" @pointermove="movePortrait" @pointerleave="resetPortrait">
      <span class="portrait-initials" aria-hidden="true">MA</span>
      <img src="/assets/marwan-portrait-2026.webp" alt="Marwan Ashraf portrait illustration" width="900" height="900" fetchpriority="high" />
    </div>
  </section>
</template>
