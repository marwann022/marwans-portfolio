<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { nextStudy } from '@/data/caseStudies.js';
import { pushWithTransition } from '@/lib/navigate.js';
import { shot } from '@/lib/images.js';

const props = defineProps({ study: { type: Object, required: true } });
const router = useRouter();
const next = computed(() => nextStudy(props.study.id));
const visible = ref(false);
let sentinelObserver;
let endObserver;

async function go(event) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
  event.preventDefault();
  await pushWithTransition(router, `/work/${next.value.id}`);
}

onMounted(() => {
  const sentinel = document.getElementById('craft-sentinel');
  const end = document.querySelector('.next-project');
  if (sentinel && 'IntersectionObserver' in window) {
    let passed = false;
    sentinelObserver = new IntersectionObserver(([entry]) => {
      passed = entry.boundingClientRect.top < 0;
      if (passed) visible.value = true;
    }, { threshold: 0 });
    sentinelObserver.observe(sentinel);
  }
  if (end && 'IntersectionObserver' in window) {
    endObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) visible.value = false;
    }, { threshold: 0.1 });
    endObserver.observe(end);
  }
});

onUnmounted(() => {
  sentinelObserver?.disconnect();
  endObserver?.disconnect();
});
</script>

<template>
  <div class="next-rail" :data-visible="visible" :aria-hidden="!visible">
    <a :href="`/work/${next.id}`" :tabindex="visible ? 0 : -1" @click="go">
      <img class="next-rail__thumb" :src="shot(next.cover, { sizes: '44px' }).src" alt="" />
      <span class="next-rail__label">Next</span>
      <span class="next-rail__name">{{ next.name }}</span>
      <span class="next-rail__arrow" aria-hidden="true">→</span>
    </a>
  </div>
</template>
