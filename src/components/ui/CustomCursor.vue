<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const enabled = ref(false);
const visible = ref(false);
const mode = ref('default'); // default | action | view
const label = ref('');
const pressed = ref(false);
const ringRef = ref(null);
const coreRef = ref(null);

let targetX = -100;
let targetY = -100;
let curX = -100;
let curY = -100;
let rafId = 0;

function tick() {
  curX += (targetX - curX) * 0.18;
  curY += (targetY - curY) * 0.18;
  if (ringRef.value) {
    ringRef.value.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
  }
  if (coreRef.value) {
    coreRef.value.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
  }
  rafId = requestAnimationFrame(tick);
}

function onMove(e) {
  targetX = e.clientX;
  targetY = e.clientY;
  if (!visible.value) {
    curX = targetX;
    curY = targetY;
    visible.value = true;
  }
  const el = e.target?.closest?.('[data-cursor], a, button');
  if (!el) {
    mode.value = 'default';
    label.value = '';
    return;
  }
  const custom = el.getAttribute('data-cursor');
  if (custom === 'view') {
    mode.value = 'view';
    label.value = el.getAttribute('data-cursor-label') || 'VIEW';
  } else {
    mode.value = 'action';
    label.value = '';
  }
}

function onDown() { pressed.value = true; }
function onUp() { pressed.value = false; }
function onLeave() { visible.value = false; }

onMounted(() => {
  if (typeof window === 'undefined') return;
  const fine = window.matchMedia('(pointer: fine)').matches;
  const wide = window.matchMedia('(min-width: 768px)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!fine || !wide || reduced) return;
  enabled.value = true;
  window.addEventListener('pointermove', onMove, { passive: true });
  window.addEventListener('pointerdown', onDown, { passive: true });
  window.addEventListener('pointerup', onUp, { passive: true });
  document.addEventListener('mouseleave', onLeave);
  rafId = requestAnimationFrame(tick);
});

onUnmounted(() => {
  cancelAnimationFrame(rafId);
  window.removeEventListener('pointermove', onMove);
  window.removeEventListener('pointerdown', onDown);
  window.removeEventListener('pointerup', onUp);
  document.removeEventListener('mouseleave', onLeave);
});
</script>

<template>
  <template v-if="enabled">
    <div
      ref="ringRef"
      class="cursor-ring"
      :class="[`is-${mode}`, { 'is-visible': visible, 'is-pressed': pressed }]"
      aria-hidden="true"
    >
      <span v-if="label" class="cursor-label">{{ label }}</span>
    </div>
    <div
      ref="coreRef"
      class="cursor-core"
      :class="{ 'is-visible': visible, 'is-hidden': mode === 'view', 'is-pressed': pressed }"
      aria-hidden="true"
    ></div>
  </template>
</template>
