<script setup>
import { computed } from 'vue';
import { RouterLink } from 'vue-router';
import { useI18n } from '@/i18n/index.js';

const { locale, lPath } = useI18n();

const kicker = computed(() =>
  locale.value === 'ar'
    ? 'مؤسسات وعلامات تجارية عملت معها'
    : 'ORGANIZATIONS & BRANDS WORKED WITH'
);

const sectionAria = computed(() =>
  locale.value === 'ar'
    ? 'مؤسسات وعلامات تجارية مختارة'
    : 'Selected organizations and brands'
);

const identities = computed(() => [
  {
    name: 'VActives Agency',
    image: '/brands/vactives.png',
    to: lPath('/projects/vactives'),
    kind: locale.value === 'ar' ? 'موقع إلكتروني منشور' : 'Live Website',
  },
  {
    name: 'GolderaPharm',
    image: '/brands/goldera.webp',
    to: lPath('/projects/goldera'),
    kind: locale.value === 'ar' ? 'نظام CRM مؤسسي' : 'Enterprise CRM',
  },
  {
    name: 'IEEE SCU',
    image: '/brands/ieee.png',
    to: lPath('/archive/ieee'),
    kind: locale.value === 'ar' ? 'إدارة إعلامية' : 'Media Direction',
  },
  {
    name: '212°F Franchise',
    image: '/brands/franchise212.png',
    to: lPath('/projects/franchise212'),
    kind: locale.value === 'ar' ? 'موقع امتياز تجاري' : 'Franchise Website',
  },
]);
</script>

<template>
  <section class="identity-section page-shell" :aria-label="sectionAria" data-reveal>
    <p class="section-kicker font-mono text-center">{{ kicker }}</p>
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
