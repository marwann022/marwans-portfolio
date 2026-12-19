<script setup>
import { RouterLink } from 'vue-router';
import { ArrowRight, Download, Briefcase, GraduationCap, Code2 } from 'lucide-vue-next';
</script>
<template>
  <section id="about" class="about-section page-shell">
    <div class="about-bento">
      <div class="bento-card bento-main" data-reveal>
        <p class="section-eyebrow">Background</p>
        <h2 class="section-heading">Trained as an engineer, working in product design.</h2>
        <p class="bento-body">
          Computer &amp; Control Engineering graduate and ITI UI/UX alumnus. I design with real component boundaries, edge states, and implementation details in mind.
        </p>
        <div class="flex flex-wrap items-center gap-4 mt-7">
          <RouterLink to="/contact" class="pill-link">
            <span>Get in touch</span>
            <ArrowRight class="w-4 h-4" :stroke-width="2" />
          </RouterLink>
          <a href="/Marwan-Ashraf-uiux%20design-CV.pdf" download="Marwan-Ashraf-uiux design-CV.pdf" class="pill-link-ghost">
            <Download class="w-4 h-4" :stroke-width="2" />
            <span>Read my CV</span>
          </a>
        </div>
      </div>

      <div class="bento-stack">
        <div class="bento-card" data-reveal>
          <div class="bento-icon"><Briefcase class="w-4 h-4" :stroke-width="1.8" /></div>
          <span class="bento-label">Recent client site · 2026</span>
          <h3>VActives Agency</h3>
          <p>UI/UX Design &amp; Vue 3 Development</p>
        </div>

        <div class="bento-card" data-reveal>
          <div class="bento-icon"><Code2 class="w-4 h-4" :stroke-width="1.8" /></div>
          <span class="bento-label">Enterprise CRM · Jan–May 2026</span>
          <h3>GolderaPharm</h3>
          <p>~50 screens across 3 field sales roles</p>
        </div>

        <div class="bento-card" data-reveal>
          <div class="bento-icon"><GraduationCap class="w-4 h-4" :stroke-width="1.8" /></div>
          <span class="bento-label">Education</span>
          <h3>B.Sc. Computer &amp; Control Eng.</h3>
          <p>ITI UI/UX Development Track</p>
        </div>
      </div>
    </div>
  </section>
</template>
