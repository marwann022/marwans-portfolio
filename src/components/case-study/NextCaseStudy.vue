<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { nextStudy } from '@/data/caseStudies.js';
import { pushWithTransition } from '@/lib/navigate.js';
import Shot from '@/components/shared/Shot.vue';

const props = defineProps({ study: { type: Object, required: true } });
const router = useRouter();
const next = computed(() => nextStudy(props.study.id));

async function go(event) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
  event.preventDefault();
  await pushWithTransition(router, `/work/${next.value.id}`);
}
</script>

<template>
  <a class="next-project shell" :href="`/work/${next.id}`" @click="go">
    <div class="next-project__thumb">
      <Shot :image="next.cover" :alt="`${next.name} interface`" sizes="200px" />
    </div>
    <div>
      <span class="next-project__label">Next</span>
      <h2 class="next-project__name">{{ next.name }}</h2>
      <p class="next-project__why">{{ next.nextWhy }}</p>
    </div>
    <div class="next-project__hint"><kbd>→</kbd> <span>{{ next.type }}</span></div>
  </a>
</template>
