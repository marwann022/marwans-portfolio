<script setup>
import { ref } from 'vue';
import { RouterLink } from 'vue-router';
import { useModalDialog } from '@/composables/useModalDialog.js';

const props = defineProps({ isOpen: { type: Boolean, default: false } });
const emit = defineEmits(['close']);
const dialog = ref(null);
useModalDialog(() => props.isOpen, dialog, () => emit('close'));
</script>

<template>
  <Teleport to="body">
    <div
      v-if="isOpen"
      id="mobile-navigation-menu"
      ref="dialog"
      tabindex="-1"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      class="mobile-menu"
    >
      <div class="mobile-menu__top">
        <span class="t-label">Menu</span>
        <button type="button" class="mobile-menu__close" aria-label="Close menu" @click="emit('close')">Close</button>
      </div>
      <nav aria-label="Mobile">
        <RouterLink to="/work" @click="emit('close')">Work</RouterLink>
        <RouterLink to="/archive" @click="emit('close')">Archive</RouterLink>
        <RouterLink to="/contact" @click="emit('close')">Contact</RouterLink>
        <a href="/Marwan_Elgammal_CV.pdf" download="Marwan_Elgammal_CV.pdf" @click="emit('close')">CV (PDF)</a>
      </nav>
      <p class="mobile-menu__foot">Open to product design and front-end roles, remote or Cairo.</p>
    </div>
  </Teleport>
</template>

<style scoped>
.mobile-menu {
  position: fixed;
  inset: 0;
  z-index: 50;
  background: var(--paper);
  color: var(--ink);
  padding: 20px;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}
.mobile-menu__top { display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--hairline-strong); padding-bottom: 12px; }
.mobile-menu__close { min-height: 44px; border: 0; background: none; font: inherit; font-weight: 600; color: var(--ink); cursor: pointer; }
nav { display: grid; padding-top: 12px; }
nav a { display: flex; align-items: center; min-height: 56px; font-size: 24px; font-weight: 800; letter-spacing: -.02em; color: var(--ink); text-decoration: none; border-bottom: 1px solid var(--hairline); }
.mobile-menu__foot { margin-top: auto; padding-top: 24px; font-size: var(--fs-small); color: var(--ink-muted); }
</style>
