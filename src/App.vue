<script setup>
import { ref, computed, watch, onErrorCaptured } from "vue";
import { RouterLink, useRoute } from "vue-router";
import AppHeader from "@/components/layout/AppHeader.vue";
import AppFooter from "@/components/layout/AppFooter.vue";
import MobileBottomNav from "@/components/layout/MobileBottomNav.vue";
import BackToTop from "@/components/shared/BackToTop.vue";
import PageLoader from "@/components/ui/PageLoader.vue";
import RouteProgress from "@/components/shared/RouteProgress.vue";
import CustomCursor from "@/components/ui/CustomCursor.vue";
import { usePageMotion } from "@/composables/usePageMotion.js";
import { stripLocalePrefix, useI18n } from "@/i18n/index.js";

const route = useRoute();
const { t, lPath } = useI18n();
usePageMotion(route);

// Locale-independent logical key prevents remounting pages or closing modals when switching EN <-> AR
const logicalRouteKey = computed(() => stripLocalePrefix(route.path));
const isContactPage = computed(() => logicalRouteKey.value === "/contact");

const hasError = ref(false);
watch(() => logicalRouteKey.value, () => { hasError.value = false; });
onErrorCaptured((error, instance, info) => {
  console.error("[portfolio] Page rendering failed", info, error);
  hasError.value = true;
  return false;
});

function reloadPage() {
  window.location.reload();
}
</script>

<template>
  <div class="portfolio-app min-h-screen flex flex-col bg-paper text-ink font-sans app-bottom-safe">
    <CustomCursor />
    <RouteProgress />
    <PageLoader />
    <a href="#main-content" class="skip-link">{{ t("skipToContent") }}</a>
    <AppHeader />
    <div id="main-content" class="flex-grow flex flex-col outline-none">
      <main v-if="hasError" class="px-5 md:px-[7vw] py-24" role="alert">
        <h1 class="text-4xl font-bold mb-6">{{ t("error.title") }}</h1>
        <p class="mb-6">{{ t("error.body") }}</p>
        <div class="flex gap-6">
          <button type="button" class="underline cursor-pointer" @click="reloadPage">{{ t("error.reload") }}</button>
          <RouterLink :to="lPath('/')" class="underline">{{ t("error.returnHome") }}</RouterLink>
        </div>
      </main>
      <router-view v-else v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" :key="logicalRouteKey" />
        </transition>
      </router-view>
    </div>
    <AppFooter v-if="!isContactPage" />
    <MobileBottomNav />
    <BackToTop />
  </div>
</template>
