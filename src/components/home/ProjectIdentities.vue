<script setup>
import { RouterLink } from 'vue-router';

const identities = [
  { name: 'VActives Agency', image: '/brands/vactives.png', to: '/projects/vactives', kind: 'Live Website' },
  { name: 'GolderaPharm', image: '/brands/goldera.webp', to: '/projects/goldera', kind: 'Enterprise CRM' },
  { name: 'IEEE SCU', image: '/brands/ieee.png', to: '/archive/ieee', kind: 'Media Direction' },
  { name: '212°F Franchise', image: '/brands/franchise212.png', to: '/projects/franchise212', kind: 'Franchise Website' },
];
</script>

<template>
  <section class="identity-section page-shell" aria-label="Selected organizations and brands" data-reveal>
    <p class="section-kicker font-mono text-center">ORGANIZATIONS &amp; BRANDS WORKED WITH</p>
    <div class="identity-row">
      <RouterLink
        v-for="identity in identities"
        :key="identity.name"
        :to="identity.to"
        :aria-label="`${identity.name} — ${identity.kind}`"
        data-cursor="action"
      >
        <div class="identity-logo">
          <img :src="identity.image" :alt="identity.name" loading="lazy" decoding="async" />
        </div>
        <span class="identity-name">{{ identity.name }}</span>
        <span class="identity-kind font-mono">{{ identity.kind }}</span>
      </RouterLink>
    </div>
  </section>
</template>
