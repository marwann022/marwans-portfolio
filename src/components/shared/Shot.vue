<script setup>
import { computed, ref } from 'vue';
import { shot } from '@/lib/images.js';

const props = defineProps({
  image: { type: String, required: true },
  alt: { type: String, default: '' },
  sizes: { type: String, default: '(max-width: 767px) 92vw, 45vw' },
  eager: { type: Boolean, default: false },
  contain: { type: Boolean, default: false },
  phone: { type: Boolean, default: false },
  transitionName: { type: Boolean, default: false }
});

const set = computed(() => shot(props.image, { sizes: props.sizes }));
const loaded = ref(false);
</script>

<template>
  <figure
    class="shot"
    :class="{ 'shot--contain': contain, 'shot--phone': phone, 'shot--transition': transitionName }"
    :style="set.ratio ? { '--shot-ratio': set.ratio } : null"
  >
    <img
      :src="set.src"
      :srcset="set.srcset"
      :sizes="set.srcset ? set.sizes : undefined"
      :alt="alt"
      :width="set.width"
      :height="set.height"
      :loading="eager ? 'eager' : 'lazy'"
      :fetchpriority="eager ? 'high' : undefined"
      decoding="async"
      :class="{ 'is-loaded': loaded }"
      @load="loaded = true"
    />
  </figure>
</template>
