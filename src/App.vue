<script setup>
import { onErrorCaptured, ref, watch } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import AppHeader from '@/components/layout/AppHeader.vue';
import AppFooter from '@/components/layout/AppFooter.vue';
import BackToTop from '@/components/shared/BackToTop.vue';
import { supportsViewTransition } from '@/lib/navigate.js';

const route = useRoute();
const hasError = ref(false);
// The view transition already cross-fades the page; the CSS fallback only runs without it.
const useFade = !supportsViewTransition();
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
  <div class="portfolio-app">
    <a href="#main-content" class="skip-link">Skip to main content</a>
    <AppHeader />
    <div id="main-content">
      <main v-if="hasError" role="alert" class="shell not-found">
        <h1 class="h2">This page could not load.</h1>
        <p class="t-body">Reload it, or go back to the work.</p>
        <p>
          <button type="button" class="link" @click="reloadPage">Reload page</button>
          <RouterLink to="/work" class="link">Work</RouterLink>
        </p>
      </main>
      <template v-else>
        <router-view v-if="!useFade" v-slot="{ Component }">
          <component :is="Component" :key="route.path" />
        </router-view>
        <router-view v-else v-slot="{ Component }">
          <transition name="page" mode="out-in">
            <component :is="Component" :key="route.path" />
          </transition>
        </router-view>
      </template>
    </div>
    <AppFooter />
    <BackToTop />
  </div>
</template>
