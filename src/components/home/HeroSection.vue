<script setup>
import { ref } from 'vue';
import { ArrowDown, Download, Layers, LayoutGrid, Code2, Globe } from 'lucide-vue-next';

const portrait = ref(null);
function movePortrait(event) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.matchMedia('(pointer: fine)').matches) return;
  const box = event.currentTarget.getBoundingClientRect();
  const px = (event.clientX - box.left) / box.width;
  const py = (event.clientY - box.top) / box.height;
  portrait.value?.style.setProperty('--rx', `${((0.5 - py) * 8).toFixed(2)}deg`);
  portrait.value?.style.setProperty('--ry', `${((px - 0.5) * 10).toFixed(2)}deg`);
}
function resetPortrait() {
  portrait.value?.style.setProperty('--rx', '0deg');
  portrait.value?.style.setProperty('--ry', '0deg');
}
</script>

<template>
  <section class="home-hero page-shell">
    <div class="hero-intro">
      <div class="hero-status">
        <span class="status-dot"></span>
        <span>Open to Product &amp; UI/UX roles · Cairo, Egypt</span>
      </div>

      <h1 class="hero-title">
        <span>I design SaaS &amp; healthcare products</span>
        <em>and build them in Vue.</em>
      </h1>

      <p class="hero-description">
        Focused on enterprise dashboards, multi-role systems, and booking flows that hold up when engineers ship them.
      </p>

      <div class="hero-actions">
        <a href="#projects" class="pill-link">
          <span>View selected work</span>
          <ArrowDown class="w-4 h-4" :stroke-width="2" />
        </a>
        <a
          href="/Marwan-Ashraf-uiux%20design-CV.pdf"
          download="Marwan-Ashraf-uiux design-CV.pdf"
          class="pill-link-ghost"
        >
          <Download class="w-4 h-4" :stroke-width="2" />
          <span>Download CV</span>
        </a>
      </div>

      <div class="hero-capabilities">
        <span><Layers class="w-3.5 h-3.5" :stroke-width="1.8" /> Product design</span>
        <span><LayoutGrid class="w-3.5 h-3.5" :stroke-width="1.8" /> Design systems</span>
        <span><Code2 class="w-3.5 h-3.5" :stroke-width="1.8" /> Vue 3 &amp; Tailwind</span>
        <span><Globe class="w-3.5 h-3.5" :stroke-width="1.8" /> Remote worldwide</span>
      </div>
    </div>

    <div
      ref="portrait"
      class="hero-portrait-card"
      @pointermove="movePortrait"
      @pointerleave="resetPortrait"
    >
      <div class="hero-portrait-glow" aria-hidden="true"></div>
      <img
        src="/assets/marwan-portrait-2026.webp"
        alt="Marwan Ashraf portrait"
        width="900"
        height="900"
        fetchpriority="high"
      />
      <div class="hero-portrait-meta">
        <strong>Marwan Ashraf Elgammal</strong>
        <span>Product &amp; UI/UX Designer</span>
      </div>
    </div>
  </section>
</template>
