<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const active = ref(false);
const progress = ref(0);
let timer = null;
let hideTimer = null;

function start() {
  clearTimeout(hideTimer);
  clearInterval(timer);
  active.value = true;
  progress.value = 18;
  timer = window.setInterval(() => {
    if (progress.value < 86) {
      progress.value += (90 - progress.value) * 0.22;
    }
  }, 90);
}

function finish() {
  clearInterval(timer);
  progress.value = 100;
  hideTimer = window.setTimeout(() => {
    active.value = false;
    window.setTimeout(() => { progress.value = 0; }, 160);
  }, 240);
}

let removeBefore = null;
let removeAfter = null;

onMounted(() => {
  removeBefore = router.beforeEach((to, from) => {
    if (to.path !== from.path) start();
  });
  removeAfter = router.afterEach(() => {
    if (active.value) finish();
  });
});

onUnmounted(() => {
  clearInterval(timer);
  clearTimeout(hideTimer);
  removeBefore?.();
  removeAfter?.();
});
</script>

<template>
  <div
    class="route-progress"
    :class="{ 'is-active': active }"
    :style="{ transform: `scaleX(${progress / 100})` }"
    aria-hidden="true"
  ></div>
</template>
