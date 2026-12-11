<script setup>
import { nextTick, ref } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import Shot from './Shot.vue';
import { pushWithTransition } from '@/lib/navigate.js';

const props = defineProps({ study: { type: Object, required: true }, eager: Boolean });
const router = useRouter();
const named = ref(false);

async function onClick(event) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
  event.preventDefault();
  named.value = true;
  await nextTick();
  await pushWithTransition(router, `/work/${props.study.id}`);
  named.value = false;
}
</script>

<template>
  <article>
    <RouterLink
      :to="`/work/${study.id}`"
      class="card"
      :aria-label="`${study.name}, ${study.oneLine}`"
      @click="onClick"
    >
      <Shot
        :image="study.cover"
        :alt="`${study.name} interface`"
        sizes="(max-width: 767px) 92vw, 45vw"
        :eager="eager"
        :transition-name="named"
      />
      <div class="card__body">
        <h3 class="card__name">{{ study.name }}</h3>
        <span class="card__year">{{ study.year }}</span>
        <p class="card__line">{{ study.oneLine }}</p>
      </div>
    </RouterLink>
  </article>
</template>
