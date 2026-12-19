<script setup>
import { ref } from 'vue';
import { ArrowDown, Download, Layers, LayoutGrid, Code2, MapPin } from 'lucide-vue-next';
import BaseButton from '@/components/ui/BaseButton.vue';

const portraitRef = ref(null);

function movePortrait(event) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.matchMedia('(pointer: fine)').matches) return;
  const el = portraitRef.value;
  if (!el) return;
  const rect = el.getBoundingClientRect();
  const px = (event.clientX - rect.left) / rect.width;
  const py = (event.clientY - rect.top) / rect.height;
  el.style.setProperty('--rx', `${((0.5 - py) * 6).toFixed(2)}deg`);
  el.style.setProperty('--ry', `${((px - 0.5) * 7).toFixed(2)}deg`);
}

function resetPortrait() {
  portraitRef.value?.style.setProperty('--rx', '0deg');
  portraitRef.value?.style.setProperty('--ry', '0deg');
}
</script>

<template>
  <section class="hero-section page-shell">
    <div class="hero-grid">
      <div class="hero-left">
        <p class="hero-kicker font-mono">PRODUCT DESIGNER · FRONTEND ENGINEER</p>
        <h1 class="hero-headline">
          Designing complex SaaS &amp; healthcare products — built to ship in Vue.
        </h1>
        <p class="hero-sub">
          I architect multi-role enterprise dashboards, component systems, and high-clarity booking flows with engineering rigor from Figma to production code.
        </p>

        <div class="hero-cta-row">
          <BaseButton href="#projects" variant="primary" size="lg">
            <span>View Selected Work</span>
            <ArrowDown class="w-4 h-4" :stroke-width="2" />
          </BaseButton>
          <BaseButton
            href="/Marwan-Ashraf-uiux%20design-CV.pdf"
            download="Marwan-Ashraf-uiux design-CV.pdf"
            variant="secondary"
            size="lg"
          >
            <Download class="w-4 h-4" :stroke-width="2" />
            <span>Download CV</span>
          </BaseButton>
        </div>

        <div class="hero-disciplines">
          <span><Layers class="w-3.5 h-3.5" :stroke-width="1.8" /> Product Systems</span>
          <span><LayoutGrid class="w-3.5 h-3.5" :stroke-width="1.8" /> Enterprise UX</span>
          <span><Code2 class="w-3.5 h-3.5" :stroke-width="1.8" /> Vue 3 &amp; Tailwind</span>
          <span><MapPin class="w-3.5 h-3.5" :stroke-width="1.8" /> Cairo · Remote</span>
        </div>
      </div>

      <aside class="hero-right">
        <div
          ref="portraitRef"
          class="hero-portrait-frame"
          @pointermove="movePortrait"
          @pointerleave="resetPortrait"
        >
          <img
            src="/assets/marwan-portrait-2026.webp"
            alt="Marwan Ashraf Elgammal portrait"
            width="900"
            height="900"
            fetchpriority="high"
          />
        </div>

        <dl class="hero-ledger">
          <div>
            <dt class="font-mono">RECENT</dt>
            <dd>VActives Agency · GolderaPharm CRM</dd>
          </div>
          <div>
            <dt class="font-mono">EDUCATION</dt>
            <dd>B.Sc. Computer &amp; Control Eng. · ITI UI/UX</dd>
          </div>
          <div>
            <dt class="font-mono">AVAILABILITY</dt>
            <dd>Full-time Product &amp; UI/UX Roles</dd>
          </div>
        </dl>
      </aside>
    </div>
  </section>
</template>
