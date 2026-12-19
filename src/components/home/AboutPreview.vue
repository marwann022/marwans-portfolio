<script setup>
import { RouterLink } from 'vue-router';
import { ArrowRight, Download, Briefcase, Building2, GraduationCap, Code2 } from 'lucide-vue-next';
import BaseButton from '@/components/ui/BaseButton.vue';
</script>

<template>
  <section id="about" class="about-section page-shell">
    <header class="section-head" data-reveal>
      <div>
        <p class="section-kicker font-mono">02 — BACKGROUND &amp; CREDENTIALS</p>
        <h2 class="section-title">Engineering foundation, product design focus</h2>
      </div>
      <div class="flex flex-wrap items-center gap-3">
        <BaseButton to="/contact" variant="primary" size="md">
          <span>Start a conversation</span>
          <ArrowRight class="w-4 h-4" :stroke-width="2" />
        </BaseButton>
        <BaseButton
          href="/Marwan-Ashraf-uiux%20design-CV.pdf"
          download="Marwan-Ashraf-uiux design-CV.pdf"
          variant="secondary"
          size="md"
        >
          <Download class="w-4 h-4" :stroke-width="2" />
          <span>Full Resume</span>
        </BaseButton>
      </div>
    </header>

    <div class="ledger-table" data-reveal>
      <div class="ledger-row">
        <div class="ledger-icon"><Briefcase class="w-4 h-4" :stroke-width="1.8" /></div>
        <div class="ledger-period font-mono">2026</div>
        <div class="ledger-org">VActives Agency</div>
        <div class="ledger-detail">UI/UX Design &amp; Vue 3 Frontend Development — Live B2B recruitment site shipped end-to-end.</div>
      </div>

      <div class="ledger-row">
        <div class="ledger-icon"><Building2 class="w-4 h-4" :stroke-width="1.8" /></div>
        <div class="ledger-period font-mono">JAN–MAY 2026</div>
        <div class="ledger-org">GolderaPharm</div>
        <div class="ledger-detail">Product UI/UX Designer — ~50 enterprise CRM screens across Manager, Supervisor, and Medical Rep roles.</div>
      </div>

      <div class="ledger-row">
        <div class="ledger-icon"><Code2 class="w-4 h-4" :stroke-width="1.8" /></div>
        <div class="ledger-period font-mono">2026</div>
        <div class="ledger-org">Information Technology Institute (ITI)</div>
        <div class="ledger-detail">UI/UX Development Track — Capstone SmartMeet AI workspace designed in Figma and built with Vue 3.</div>
      </div>

      <div class="ledger-row">
        <div class="ledger-icon"><GraduationCap class="w-4 h-4" :stroke-width="1.8" /></div>
        <div class="ledger-period font-mono">DEGREE</div>
        <div class="ledger-org">Computer &amp; Control Engineering</div>
        <div class="ledger-detail">Systems-oriented engineering background supporting structured IA, state modeling, and clean developer handoff.</div>
      </div>
    </div>
  </section>
</template>
