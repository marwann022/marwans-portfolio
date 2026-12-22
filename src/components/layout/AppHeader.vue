<script setup>
import { ref, computed } from "vue";
import { RouterLink, useRoute, useRouter } from "vue-router";
import { Download } from "lucide-vue-next";
import BaseButton from "@/components/ui/BaseButton.vue";
import MobileMenu from "./MobileMenu.vue";
import { useSlidingIndicator } from "@/composables/useMotionPrimitives.js";
import {
  useI18n,
  localePath,
  stripLocalePrefix,
  saveStoredLocale,
} from "@/i18n/index.js";

const route = useRoute();
const router = useRouter();
const { locale, t, lPath } = useI18n();

const menuOpen = ref(false);
const navRef = ref(null);

function toggleMenu() { menuOpen.value = !menuOpen.value; }
function closeMenu() { menuOpen.value = false; }

const logicalPath = computed(() => stripLocalePrefix(route.path));
const isHomeActive = computed(() => logicalPath.value === "/");
const isWorkActive = computed(
  () =>
    logicalPath.value === "/projects" ||
    logicalPath.value === "/work" ||
    logicalPath.value.startsWith("/projects/") ||
    logicalPath.value.startsWith("/archive/")
);
const isContactActive = computed(() => logicalPath.value === "/contact");

const activeNavKey = computed(() => {
  const sec = isHomeActive.value ? "home" : isWorkActive.value ? "projects" : isContactActive.value ? "contact" : "";
  return `${locale.value}:${sec}`;
});

const { indicatorStyle, measure } = useSlidingIndicator(navRef, () => activeNavKey.value);

function switchLanguage() {
  const nextLocale = locale.value === "ar" ? "en" : "ar";
  saveStoredLocale(nextLocale);
  const nextPath = localePath(route.path, nextLocale);
  router.push({
    path: nextPath,
    query: route.query,
    hash: route.hash,
  });
}
</script>

<template>
  <header class="site-header sticky top-0 z-40">
    <div class="reading-progress" aria-hidden="true"></div>
    <div class="header-inner page-shell gap-2 sm:gap-4">
      <RouterLink
        :to="lPath('/')"
        class="brand-mark motion-press min-w-0"
        :aria-label="t('nav.goHome')"
        data-cursor="action"
        @click="closeMenu"
      >
        <span class="w-8 h-8 rounded-lg border border-line bg-surface inline-flex items-center justify-center overflow-hidden p-0.5 shrink-0">
          <img src="/assets/marwan-portrait-2026.webp" alt="" class="w-full h-full object-contain" width="32" height="32" />
        </span>
        <span class="brand-name truncate">{{ t("brandName") }}</span>
      </RouterLink>

      <!-- 02 — Sliding Tab Indicator Navigation -->
      <nav
        ref="navRef"
        class="header-nav relative hidden md:flex items-center gap-8"
        :aria-label="t('nav.mainNavLabel')"
        @pointerleave="measure()"
      >
        <span
          class="sliding-indicator header-nav-pill"
          :style="indicatorStyle"
          aria-hidden="true"
        ></span>
        <RouterLink
          :to="lPath('/')"
          data-tab-item
          :class="['nav-link', isHomeActive && 'is-active']"
          :aria-current="isHomeActive ? 'page' : undefined"
          data-cursor="action"
          @pointerenter="measure($event.currentTarget)"
        >
          {{ t("nav.home") }}
        </RouterLink>
        <RouterLink
          :to="lPath('/projects')"
          data-tab-item
          :class="['nav-link', isWorkActive && 'is-active']"
          :aria-current="isWorkActive ? 'page' : undefined"
          data-cursor="action"
          @pointerenter="measure($event.currentTarget)"
        >
          {{ t("nav.projects") }}
        </RouterLink>
        <RouterLink
          :to="lPath('/contact')"
          data-tab-item
          :class="['nav-link', isContactActive && 'is-active']"
          :aria-current="isContactActive ? 'page' : undefined"
          data-cursor="action"
          @pointerenter="measure($event.currentTarget)"
        >
          {{ t("nav.contact") }}
        </RouterLink>
      </nav>

      <MobileMenu :is-open="menuOpen" @close="closeMenu" />

      <div class="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
        <!-- Compact Bilingual Language Switch (44x44 min hit target, no flags) -->
        <button
          type="button"
          class="lang-switch motion-press min-w-[44px] min-h-[44px] md:min-h-[38px] px-2.5 sm:px-3 rounded-lg border border-line bg-surface hover:border-ink text-ink text-[13px] font-bold inline-flex items-center justify-center cursor-pointer shrink-0"
          :lang="t('switchDestLang')"
          :aria-label="t('switchAria')"
          data-cursor="action"
          @click="switchLanguage"
        >
          {{ t("switchLabel") }}
        </button>

        <div class="hidden md:block">
          <BaseButton
            href="/Marwan_Elgammal_CV.pdf"
            download="Marwan_Elgammal_CV.pdf"
            variant="primary"
            size="sm"
            :aria-label="t('nav.downloadResumeFull')"
          >
            <Download class="w-3.5 h-3.5" :stroke-width="2" />
            <span>{{ t("nav.resumeCv") }}</span>
          </BaseButton>
        </div>

        <!-- 07 — Icon Morphing Hamburger ↔ X (44x44 touch target) -->
        <button
          type="button"
          class="motion-press hidden max-md:inline-flex w-11 h-11 items-center justify-center rounded-lg border border-line bg-surface text-ink cursor-pointer shrink-0"
          :aria-expanded="menuOpen"
          aria-controls="mobile-navigation-menu"
          :aria-label="menuOpen ? t('nav.closeMenu') : t('nav.openMenu')"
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

.lang-switch {
  line-height: 1;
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

@media (max-width: 360px) {
  .brand-name {
    font-size: 13.5px;
  }
  .lang-switch {
    padding-inline: 8px;
    font-size: 12px;
  }
}
</style>
