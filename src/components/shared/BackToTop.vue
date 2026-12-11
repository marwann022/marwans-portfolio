<script setup>
import { onMounted, onUnmounted, ref } from 'vue';

const visible = ref(false);
let frame = 0;

function check() {
  frame = 0;
  visible.value = window.scrollY > window.innerHeight * 1.5;
}
function onScroll() {
  if (!frame) frame = requestAnimationFrame(check);
}
function toTop() {
  window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true });
  check();
});
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll);
  cancelAnimationFrame(frame);
});
</script>

<template>
  <button type="button" class="back-to-top" :data-visible="visible" @click="toTop">
    Back to top <font-awesome-icon icon="fa-solid fa-arrow-up" aria-hidden="true" />
  </button>
</template>
