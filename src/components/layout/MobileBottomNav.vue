<script setup>
import { computed } from "vue";
import { RouterLink, useRoute } from "vue-router";
import { Home, FolderKanban, Send, FileDown } from "lucide-vue-next";

const route = useRoute();

const isHome = computed(() => route.path === "/");
const isProjects = computed(
  () =>
    route.path === "/projects" ||
    route.path === "/work" ||
    route.path.startsWith("/projects/") ||
    route.path.startsWith("/archive/")
);
const isContact = computed(() => route.path === "/contact");
</script>

<template>
  <nav
    class="mobile-bottom-nav md:hidden fixed bottom-0 inset-x-0 z-40 bg-paper/95 backdrop-blur-md border-t border-line"
    aria-label="Mobile quick navigation"
  >
    <div class="grid grid-cols-4 items-stretch px-2 pt-1.5">
      <RouterLink
        to="/"
        :class="['mobile-tab', isHome && 'is-active']"
        :aria-current="isHome ? 'page' : undefined"
      >
        <span class="mobile-tab-indicator" aria-hidden="true"></span>
        <Home class="w-5 h-5" :stroke-width="isHome ? 2.3 : 1.8" />
        <span>Home</span>
      </RouterLink>

      <RouterLink
        to="/projects"
        :class="['mobile-tab', isProjects && 'is-active']"
        :aria-current="isProjects ? 'page' : undefined"
      >
        <span class="mobile-tab-indicator" aria-hidden="true"></span>
        <FolderKanban class="w-5 h-5" :stroke-width="isProjects ? 2.3 : 1.8" />
        <span>Projects</span>
      </RouterLink>

      <RouterLink
        to="/contact"
        :class="['mobile-tab', isContact && 'is-active']"
        :aria-current="isContact ? 'page' : undefined"
      >
        <span class="mobile-tab-indicator" aria-hidden="true"></span>
        <Send class="w-5 h-5" :stroke-width="isContact ? 2.3 : 1.8" />
        <span>Contact</span>
      </RouterLink>

      <a
        href="/Marwan_Elgammal_CV.pdf"
        download="Marwan_Elgammal_CV.pdf"
        class="mobile-tab"
        aria-label="Download Resume PDF"
      >
        <span class="mobile-tab-indicator" aria-hidden="true"></span>
        <FileDown class="w-5 h-5" :stroke-width="1.8" />
        <span>Resume</span>
      </a>
    </div>
  </nav>
</template>

<style scoped>
.mobile-bottom-nav {
  padding-bottom: max(8px, env(safe-area-inset-bottom));
  box-shadow: 0 -6px 24px rgba(17, 18, 20, 0.06);
}

.mobile-tab {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  min-height: 52px;
  border-radius: 10px;
  color: #5C6069;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: -0.01em;
  text-decoration: none;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition: color 0.16s ease, background-color 0.16s ease, transform 0.12s ease;
}

.mobile-tab:active {
  transform: scale(0.94);
  background-color: rgba(17, 18, 20, 0.05);
}

.mobile-tab-indicator {
  position: absolute;
  top: -6px;
  width: 24px;
  height: 2.5px;
  border-radius: 999px;
  background: #1C3D5A;
  opacity: 0;
  transform: scaleX(0.5);
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.mobile-tab.is-active {
  color: #1C3D5A;
}

.mobile-tab.is-active .mobile-tab-indicator {
  opacity: 1;
  transform: scaleX(1);
}
</style>
