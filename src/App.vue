<script setup>
import { ref, watch, onErrorCaptured } from "vue";
import { RouterLink, useRoute } from "vue-router";
import AppHeader from "@/components/layout/AppHeader.vue";
import AppFooter from "@/components/layout/AppFooter.vue";
import MobileBottomNav from "@/components/layout/MobileBottomNav.vue";
import BackToTop from "@/components/shared/BackToTop.vue";
import PageLoader from "@/components/ui/PageLoader.vue";
import RouteProgress from "@/components/shared/RouteProgress.vue";
import CustomCursor from "@/components/ui/CustomCursor.vue";
import { usePageMotion } from '@/composables/usePageMotion.js';

const route = useRoute();
usePageMotion(route);
const hasError = ref(false);
watch(() => route.fullPath, () => { hasError.value = false; });
onErrorCaptured((error, instance, info) => {
  console.error('[portfolio] Page rendering failed', info, error);
  hasError.value = true;
  return false;
});

function reloadPage() {
  window.location.reload();
}
</script>

<template>
  <div class="portfolio-app min-h-screen flex flex-col bg-paper text-ink font-sans pb-[72px] md:pb-0">
    <CustomCursor />
    <RouteProgress />
    <PageLoader />
    <a href="#main-content" class="skip-link">Skip to main content</a>
    <AppHeader />
    <div id="main-content" class="flex-grow flex flex-col">
      <main v-if="hasError" class="px-5 md:px-[7vw] py-24" role="alert">
        <h1 class="text-4xl font-bold mb-6">This page couldn't load.</h1>
        <p class="mb-6">Please try again or return to the portfolio.</p>
        <div class="flex gap-6">
          <button type="button" class="underline" @click="reloadPage">Reload page</button>
          <RouterLink to="/" class="underline">Return to Index</RouterLink>
        </div>
      </main>
      <router-view v-else v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" :key="route.path" />
        </transition>
      </router-view>
    </div>
    <AppFooter v-if="route.path !== '/contact'" />
    <MobileBottomNav />
    <BackToTop />
  </div>
</template>
