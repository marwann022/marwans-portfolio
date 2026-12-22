<script setup>
import { computed, ref } from "vue";
import { RouterLink, useRoute } from "vue-router";
import { Home, FolderKanban, Send, FileDown } from "lucide-vue-next";
import { useSlidingIndicator } from "@/composables/useMotionPrimitives.js";
import { stripLocalePrefix, useI18n } from "@/i18n/index.js";

const route = useRoute();
const { locale, t, lPath } = useI18n();
const tabsRef = ref(null);

const logicalPath = computed(() => stripLocalePrefix(route.path));
const isHome = computed(() => logicalPath.value === "/");
const isProjects = computed(
  () =>
    logicalPath.value === "/projects" ||
    logicalPath.value === "/work" ||
    logicalPath.value.startsWith("/projects/") ||
    logicalPath.value.startsWith("/archive/")
);
const isContact = computed(() => logicalPath.value === "/contact");

const activeKey = computed(() => {
  const sec = isHome.value ? "home" : isProjects.value ? "projects" : isContact.value ? "contact" : "";
  return `${locale.value}:${sec}`;
});

const { indicatorStyle } = useSlidingIndicator(tabsRef, () => activeKey.value);
</script>

<template>
  <nav
    class="mobile-bottom-nav md:hidden fixed bottom-0 inset-x-0 z-40 bg-paper/95 backdrop-blur-md border-t border-line"
    :aria-label="t('nav.mobileNavLabel')"
  >
    <div ref="tabsRef" class="relative grid grid-cols-4 items-stretch px-2 pt-1.5">
      <span
        class="sliding-indicator mobile-sliding-pill"
        :style="indicatorStyle"
        aria-hidden="true"
      ></span>

      <RouterLink
        :to="lPath('/')"
        data-tab-item
        :class="['mobile-tab', isHome && 'is-active']"
        :aria-current="isHome ? 'page' : undefined"
      >
        <Home class="w-5 h-5" :stroke-width="isHome ? 2.3 : 1.8" />
        <span>{{ t("nav.home") }}</span>
      </RouterLink>

      <RouterLink
        :to="lPath('/projects')"
        data-tab-item
        :class="['mobile-tab', isProjects && 'is-active']"
        :aria-current="isProjects ? 'page' : undefined"
      >
        <FolderKanban class="w-5 h-5" :stroke-width="isProjects ? 2.3 : 1.8" />
        <span>{{ t("nav.projects") }}</span>
      </RouterLink>

      <RouterLink
        :to="lPath('/contact')"
        data-tab-item
        :class="['mobile-tab', isContact && 'is-active']"
        :aria-current="isContact ? 'page' : undefined"
      >
        <Send class="w-5 h-5" :stroke-width="isContact ? 2.3 : 1.8" />
        <span>{{ t("nav.contact") }}</span>
      </RouterLink>

      <a
        href="/Marwan_Elgammal_CV.pdf"
        download="Marwan_Elgammal_CV.pdf"
        class="mobile-tab"
        :aria-label="t('nav.downloadResumeFull')"
      >
        <FileDown class="w-5 h-5" :stroke-width="1.8" />
        <span>{{ t("nav.resume") }}</span>
      </a>
    </div>
  </nav>
</template>

<style scoped>
.mobile-bottom-nav {
  padding-bottom: max(8px, env(safe-area-inset-bottom));
  box-shadow: 0 -6px 24px rgba(17, 18, 20, 0.06);
}

.mobile-sliding-pill {
  border-radius: 12px;
  background: rgba(28, 61, 90, 0.09);
  border-top: 2px solid #1C3D5A;
}

.mobile-tab {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  min-height: 52px;
  border-radius: 12px;
  color: #5C6069;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: -0.01em;
  text-decoration: none;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: color 0.18s ease, transform 0.18s var(--spring-press);
}

.mobile-tab:active {
  transform: scale(0.93);
}

.mobile-tab.is-active {
  color: #1C3D5A;
}
</style>
