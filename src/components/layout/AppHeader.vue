<script setup>
import { ref, computed } from "vue";
import { RouterLink, useRoute } from "vue-router";
import { Download, Menu, X } from "lucide-vue-next";
import BaseButton from "@/components/ui/BaseButton.vue";
import MobileMenu from "./MobileMenu.vue";

const route = useRoute();
const menuOpen = ref(false);

function toggleMenu() { menuOpen.value = !menuOpen.value; }
function closeMenu() { menuOpen.value = false; }

const isHomeActive = computed(() => route.path === "/");
const isWorkActive = computed(() => route.path === "/projects" || route.path === "/work" || route.path.startsWith("/projects/"));
const isContactActive = computed(() => route.path === "/contact");
</script>

<template>
  <header class="site-header sticky top-0 z-40">
    <div class="reading-progress" aria-hidden="true"></div>
    <div class="header-inner page-shell">
      <RouterLink
        to="/"
        class="brand-mark"
        aria-label="Go to homepage"
        data-cursor="action"
        @click="closeMenu"
      >
        <span class="w-8 h-8 rounded-lg border border-line bg-surface inline-flex items-center justify-center overflow-hidden p-0.5 shrink-0">
          <img src="/assets/marwan-portrait-2026.webp" alt="" class="w-full h-full object-contain" width="32" height="32" />
        </span>
        <span class="brand-name">Marwan Elgammal</span>
      </RouterLink>

      <nav class="hidden md:flex items-center gap-8" aria-label="Main Navigation">
        <RouterLink to="/" :class="['nav-link', isHomeActive && 'is-active']" data-cursor="action">Home</RouterLink>
        <RouterLink to="/projects" :class="['nav-link', isWorkActive && 'is-active']" data-cursor="action">Projects</RouterLink>
        <RouterLink to="/contact" :class="['nav-link', isContactActive && 'is-active']" data-cursor="action">Contact</RouterLink>
      </nav>

      <MobileMenu :is-open="menuOpen" @close="closeMenu" />

      <div class="flex items-center gap-3">
        <div class="hidden md:block">
          <BaseButton
            href="/Marwan_Elgammal_CV.pdf"
            download="Marwan_Elgammal_CV.pdf"
            variant="primary"
            size="sm"
          >
            <Download class="w-3.5 h-3.5" :stroke-width="2" />
            <span>Resume / CV</span>
          </BaseButton>
        </div>

        <button
          class="hidden max-md:inline-flex w-10 h-10 items-center justify-center rounded-lg border border-line bg-surface text-ink cursor-pointer"
          :aria-expanded="menuOpen"
          aria-controls="mobile-navigation-menu"
          :aria-label="menuOpen ? 'Close navigation menu' : 'Open navigation menu'"
          @click="toggleMenu"
        >
          <X v-if="menuOpen" class="w-4 h-4" />
          <Menu v-else class="w-4 h-4" />
        </button>
      </div>
    </div>
  </header>
</template>
