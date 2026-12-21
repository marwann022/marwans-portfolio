<script setup>
import { ref, computed } from "vue";
import { RouterLink, useRoute } from "vue-router";
import { Download } from "lucide-vue-next";
import BaseButton from "@/components/ui/BaseButton.vue";
import MobileMenu from "./MobileMenu.vue";
import { useSlidingIndicator } from "@/composables/useMotionPrimitives.js";

const route = useRoute();
const menuOpen = ref(false);
const navRef = ref(null);

function toggleMenu() { menuOpen.value = !menuOpen.value; }
function closeMenu() { menuOpen.value = false; }

const isHomeActive = computed(() => route.path === "/");
const isWorkActive = computed(() => route.path === "/projects" || route.path === "/work" || route.path.startsWith("/projects/") || route.path.startsWith("/archive/"));
const isContactActive = computed(() => route.path === "/contact");

const activeNavKey = computed(() => {
  if (isHomeActive.value) return "home";
  if (isWorkActive.value) return "projects";
  if (isContactActive.value) return "contact";
  return "";
});

const { indicatorStyle, measure } = useSlidingIndicator(navRef, () => activeNavKey.value);
</script>

<template>
  <header class="site-header sticky top-0 z-40">
    <div class="reading-progress" aria-hidden="true"></div>
    <div class="header-inner page-shell">
      <RouterLink
        to="/"
        class="brand-mark motion-press"
        aria-label="Go to homepage"
        data-cursor="action"
        @click="closeMenu"
      >
        <span class="w-8 h-8 rounded-lg border border-line bg-surface inline-flex items-center justify-center overflow-hidden p-0.5 shrink-0">
          <img src="/assets/marwan-portrait-2026.webp" alt="" class="w-full h-full object-contain" width="32" height="32" />
        </span>
        <span class="brand-name">Marwan Elgammal</span>
      </RouterLink>

      <!-- 02 — Sliding Tab Indicator Navigation -->
      <nav
        ref="navRef"
        class="header-nav relative hidden md:flex items-center gap-8"
        aria-label="Main Navigation"
        @pointerleave="measure()"
      >
        <span
          class="sliding-indicator header-nav-pill"
          :style="indicatorStyle"
          aria-hidden="true"
        ></span>
        <RouterLink
          to="/"
          data-tab-item
          :class="['nav-link', isHomeActive && 'is-active']"
          data-cursor="action"
          @pointerenter="measure($event.currentTarget)"
        >
          Home
        </RouterLink>
        <RouterLink
          to="/projects"
          data-tab-item
          :class="['nav-link', isWorkActive && 'is-active']"
          data-cursor="action"
          @pointerenter="measure($event.currentTarget)"
        >
          Projects
        </RouterLink>
        <RouterLink
          to="/contact"
          data-tab-item
          :class="['nav-link', isContactActive && 'is-active']"
          data-cursor="action"
          @pointerenter="measure($event.currentTarget)"
        >
          Contact
        </RouterLink>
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

        <!-- 07 — Icon Morphing Hamburger ↔ X -->
        <button
          class="motion-press hidden max-md:inline-flex w-10 h-10 items-center justify-center rounded-lg border border-line bg-surface text-ink cursor-pointer"
          :aria-expanded="menuOpen"
          aria-controls="mobile-navigation-menu"
          :aria-label="menuOpen ? 'Close navigation menu' : 'Open navigation menu'"
          @click="toggleMenu"
        >
          <span class="morph-burger" :class="{ 'is-open': menuOpen }" aria-hidden="true">
            <span class="morph-burger-line morph-burger-line--top"></span>
            <span class="morph-burger-line morph-burger-line--mid"></span>
            <span class="morph-burger-line morph-burger-line--bot"></span>
          </span>
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header-nav :deep(.nav-link::after) {
  display: none !important;
}

.header-nav-pill {
  top: auto !important;
  bottom: -4px;
  height: 2px !important;
  border-radius: 999px;
  background: var(--ink, #111214);
}

.morph-burger {
  position: relative;
  width: 16px;
  height: 12px;
  display: block;
}

.morph-burger-line {
  position: absolute;
  left: 0;
  width: 16px;
  height: 1.75px;
  border-radius: 999px;
  background: currentColor;
  transform-origin: center;
  transition: transform 0.32s var(--spring-snappy), opacity 0.18s ease, top 0.24s ease;
}

.morph-burger-line--top { top: 0; }
.morph-burger-line--mid { top: 5px; }
.morph-burger-line--bot { top: 10px; }

.morph-burger.is-open .morph-burger-line--top {
  top: 5px;
  transform: rotate(45deg);
}
.morph-burger.is-open .morph-burger-line--mid {
  opacity: 0;
  transform: scaleX(0);
}
.morph-burger.is-open .morph-burger-line--bot {
  top: 5px;
  transform: rotate(-45deg);
}
</style>
