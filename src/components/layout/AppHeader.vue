<script setup>
import { computed, ref } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import MobileMenu from './MobileMenu.vue';

const route = useRoute();
const menuOpen = ref(false);

const isWork = computed(() => route.path === '/work' || route.path.startsWith('/work/'));
const isArchive = computed(() => route.path.startsWith('/archive'));
const isContact = computed(() => route.path === '/contact');
</script>

<template>
  <header class="site-header">
    <RouterLink to="/" class="site-header__brand" aria-label="Marwan Elgammal, home">Marwan Elgammal</RouterLink>
    <nav class="site-nav" aria-label="Main">
      <RouterLink to="/work" :aria-current="isWork ? 'page' : undefined">Work</RouterLink>
      <RouterLink to="/archive" :aria-current="isArchive ? 'page' : undefined">Archive</RouterLink>
      <RouterLink to="/contact" :aria-current="isContact ? 'page' : undefined">Contact</RouterLink>
      <a href="/Marwan_Elgammal_CV.pdf" download="Marwan_Elgammal_CV.pdf">CV (PDF)</a>
    </nav>
    <button
      class="site-header__menu"
      type="button"
      :aria-expanded="menuOpen"
      aria-controls="mobile-navigation-menu"
      :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
      @click="menuOpen = !menuOpen"
    >
      <font-awesome-icon :icon="menuOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-plus'" />
    </button>
    <MobileMenu :is-open="menuOpen" @close="menuOpen = false" />
  </header>
</template>

<style scoped>
.site-header__menu {
  display: none;
  min-width: 44px;
  min-height: 44px;
  align-items: center;
  justify-content: center;
  border: 0;
  background: none;
  color: var(--ink);
  font-size: 18px;
  cursor: pointer;
}
@media (max-width: 767px) {
  .site-nav { display: none; }
  .site-header__menu { display: inline-flex; }
}
</style>
