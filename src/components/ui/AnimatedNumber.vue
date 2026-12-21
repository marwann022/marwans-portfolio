<script setup>
import { ref, watch, onUnmounted } from 'vue';
import { createSpring } from '@/composables/useMotionPrimitives.js';

const props = defineProps({
  value: { type: Number, required: true },
  prefix: { type: String, default: '' },
  suffix: { type: String, default: '' },
  pad: { type: Number, default: 0 },
});

const display = ref(props.value);
const spring = createSpring(props.value, { stiffness: 180, damping: 24, precision: 0.05 });

watch(
  () => props.value,
  (next) => {
    spring.setTarget(next, (v) => {
      display.value = Math.round(v);
    });
  }
);

onUnmounted(() => spring.destroy());

function formatted() {
  const num = String(display.value);
  return props.pad > 0 ? num.padStart(props.pad, '0') : num;
}
</script>

<template>
  <span class="animated-number">{{ prefix }}{{ formatted() }}{{ suffix }}</span>
</template>

<style scoped>
.animated-number {
  font-variant-numeric: tabular-nums;
  display: inline-block;
}
</style>
