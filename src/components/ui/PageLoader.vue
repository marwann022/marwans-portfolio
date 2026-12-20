<script setup>
import { ref, onMounted } from 'vue';

const STORAGE_KEY = 'ma-studio-v3-loaded';
const visible = ref(false);
const leaving = ref(false);
const progress = ref(0);

onMounted(() => {
  if (typeof window === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  try {
    if (sessionStorage.getItem(STORAGE_KEY)) return;
    sessionStorage.setItem(STORAGE_KEY, '1');
  } catch {
    return;
  }

  visible.value = true;
  const duration = 980;
  const start = performance.now();

  function step(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    progress.value = Math.round(eased * 100);
    if (t < 1) {
      requestAnimationFrame(step);
    } else {
      window.setTimeout(() => { leaving.value = true; }, 140);
      window.setTimeout(() => { visible.value = false; }, 780);
    }
  }
  requestAnimationFrame(step);
});
</script>

<template>
  <div
    v-if="visible"
    class="page-loader"
    :class="{ 'is-leaving': leaving }"
    aria-hidden="true"
  >
    <div class="loader-top">
      <span class="font-mono">MARWAN ELGAMMAL</span>
      <span class="font-mono">INDEX / 2026</span>
    </div>

    <div class="loader-center">
      <div class="loader-title-mask">
        <p class="loader-title">Product Design &amp; Frontend Systems</p>
      </div>
      <div class="loader-track">
        <div class="loader-fill" :style="{ transform: `scaleX(${progress / 100})` }"></div>
      </div>
    </div>

    <div class="loader-bottom">
      <span class="font-mono">ISMAILIA, EG</span>
      <span class="loader-pct font-mono">{{ String(progress).padStart(3, '0') }}%</span>
    </div>
  </div>
</template>
