<script setup>
import { ref, computed } from "vue";
import { RouterLink, useRoute } from "vue-router";
import { Download, Menu, X } from "lucide-vue-next";
import MobileMenu from "./MobileMenu.vue";

const route = useRoute();
const menuOpen = ref(false);

function toggleMenu() {
  menuOpen.value = !menuOpen.value;
}

function closeMenu() {
  menuOpen.value = false;
}

const isHomeActive = computed(() => route.path === "/");
const isWorkActive = computed(() => route.path === "/projects" || route.path === "/work" || route.path.startsWith("/projects/"));
const isContactActive = computed(() => route.path === "/contact");
</script>

<template>
  <header class="site-header sticky top-0 z-40 px-4 md:px-8 pt-3.5 pb-2">
    <div class="reading-progress" aria-hidden="true"></div>
    <div class="header-glass mx-auto max-w-[1328px] h-[60px] max-md:h-[56px] px-4 md:px-5 flex items-center justify-between rounded-2xl">
      <!-- Brand mark -->
      <RouterLink
        to="/"
        class="inline-flex items-center gap-2.5 text-[15px] font-bold tracking-[-0.02em] text-ink"
        aria-label="Go to homepage"
        @click="closeMenu"
      >
        <span class="w-7 h-7 rounded-lg bg-white/10 border border-white/15 grid place-items-center text-[12px] font-extrabold text-ink">MA</span>
        <span class="max-sm:hidden">Marwan Elgammal</span>
      </RouterLink>

      <!-- Desktop nav pills -->
      <nav class="hidden md:flex items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/[0.07]" aria-label="Main Navigation">
        <RouterLink
          to="/"
          :class="['nav-pill', isHomeActive && 'is-active']"
        >Home</RouterLink>
        <RouterLink
          to="/projects"
          :class="['nav-pill', isWorkActive && 'is-active']"
        >Work</RouterLink>
        <RouterLink
          to="/contact"
          :class="['nav-pill', isContactActive && 'is-active']"
        >Contact</RouterLink>
      </nav>

      <!-- Mobile Drawer Navigation -->
      <MobileMenu :is-open="menuOpen" @close="closeMenu" />

      <!-- Actions -->
      <div class="flex items-center gap-2.5">
        <a
          href="/Marwan-Ashraf-uiux%20design-CV.pdf"
          download="Marwan-Ashraf-uiux design-CV.pdf"
          class="hidden sm:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl text-[12px] font-semibold text-ink/90 bg-white/[0.05] hover:bg-white/[0.11] border border-white/[0.1] transition-all active:scale-[0.97]"
        >
          <Download class="w-3.5 h-3.5" :stroke-width="2" />
          <span>CV</span>
        </a>

        <a
          href="mailto:marwanelgammal0@gmail.com"
          class="hidden md:inline-flex items-center gap-2 h-9 px-3.5 rounded-xl text-[12px] font-semibold text-[#090a0d] bg-[#f5f5f7] hover:bg-white transition-all active:scale-[0.97]"
        >
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Available</span>
        </a>

        <button
          class="hidden max-md:inline-flex w-10 h-10 items-center justify-center rounded-xl bg-white/[0.05] border border-white/10 text-ink cursor-pointer"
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
