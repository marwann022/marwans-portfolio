<script setup>
import { ref, onMounted } from 'vue';

const STORAGE_KEY = 'ma-intro-seen';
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
  const duration = 1050;
  const start = performance.now();

  function tick(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    progress.value = Math.round(eased * 100);
    if (t < 1) {
      requestAnimationFrame(tick);
    } else {
      window.setTimeout(() => { leaving.value = true; }, 140);
      window.setTimeout(() => { visible.value = false; }, 820);
    }
  }
  requestAnimationFrame(tick);
});
</script>

<template>
  <div
    v-if="visible"
    class="intro-curtain"
    :class="{ 'is-leaving': leaving }"
    aria-hidden="true"
  >
    <div class="intro-curtain-top">
      <span>Marwan Ashraf</span>
      <span>Cairo · 2026</span>
    </div>

    <div class="intro-curtain-center">
      <p class="intro-curtain-name">Selected Product Work</p>
      <div class="intro-curtain-rule"></div>
      <p class="intro-curtain-role">UI/UX Design &amp; Vue Engineering</p>
    </div>

    <div class="intro-curtain-bottom">
      <div class="intro-curtain-bar">
        <div class="intro-curtain-fill" :style="{ transform: `scaleX(${progress / 100})` }"></div>
      </div>
      <div class="intro-curtain-meta">
        <span>Preparing portfolio</span>
        <span class="intro-curtain-count">{{ String(progress).padStart(2, '0') }}</span>
      </div>
    </div>
  </div>
</template>
