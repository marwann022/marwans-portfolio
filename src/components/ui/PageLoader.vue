<script setup>
import { ref, onMounted } from 'vue';

const visible = ref(false);
const entered = ref(false);
const morphing = ref(false);
const progress = ref(0);
const portraitWrapRef = ref(null);
const morphStyle = ref({});

const RING_RADIUS = 72;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

function beginMorph() {
  const target = document.querySelector('[data-hero-portrait]');
  const source = portraitWrapRef.value;

  if (target && source) {
    const sRect = source.getBoundingClientRect();
    const tRect = target.getBoundingClientRect();

    if (tRect.width > 0 && tRect.top < window.innerHeight && tRect.bottom > 0) {
      const dx = tRect.left + tRect.width / 2 - (sRect.left + sRect.width / 2);
      const dy = tRect.top + tRect.height / 2 - (sRect.top + sRect.height / 2);
      const scale = tRect.width / sRect.width;

      morphStyle.value = {
        transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`,
      };
    } else {
      morphStyle.value = {
        transform: 'translate3d(0, -32px, 0) scale(0.7)',
        opacity: '0',
      };
    }
  } else {
    morphStyle.value = {
      transform: 'translate3d(0, -32px, 0) scale(0.7)',
      opacity: '0',
    };
  }

  morphing.value = true;

  // Reveal the hero portrait right as the morph lands on its exact pixel
  window.setTimeout(() => {
    document.documentElement.classList.remove('is-loader-morphing');
  }, 700);

  window.setTimeout(() => {
    visible.value = false;
  }, 820);
}

onMounted(() => {
  if (typeof window === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  visible.value = true;
  document.documentElement.classList.add('is-loader-morphing');

  // Trigger clean entrance on next paint (using transition, NOT keyframe fill-mode)
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      entered.value = true;
    });
  });

  const duration = 1050;
  const start = performance.now();

  function step(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    progress.value = Math.round(eased * 100);
    if (t < 1) {
      requestAnimationFrame(step);
    } else {
      window.setTimeout(beginMorph, 140);
    }
  }
  requestAnimationFrame(step);
});
</script>

<template>
  <div
    v-if="visible"
    class="portrait-loader"
    :class="{ 'is-entered': entered, 'is-morphing': morphing }"
    aria-hidden="true"
  >
    <!-- Deep Ink Architectural Curtain that wipes upward to reveal the hero -->
    <div class="portrait-loader-curtain"></div>

    <!-- Centered Portrait Stage (FLIP-morphs directly into PORTF[face]LIO) -->
    <div class="portrait-loader-stage">
      <div
        ref="portraitWrapRef"
        class="portrait-loader-mover"
        :style="morphStyle"
      >
        <!-- Circular SVG Progress Ring around Marwan's Face -->
        <svg class="portrait-loader-ring" viewBox="0 0 160 160" fill="none">
          <circle
            cx="80"
            cy="80"
            :r="RING_RADIUS"
            stroke="rgba(246, 246, 244, 0.14)"
            stroke-width="2"
          />
          <circle
            cx="80"
            cy="80"
            :r="RING_RADIUS"
            stroke="#F6F6F4"
            stroke-width="2.5"
            stroke-linecap="round"
            :stroke-dasharray="RING_CIRCUMFERENCE"
            :stroke-dashoffset="RING_CIRCUMFERENCE * (1 - progress / 100)"
            transform="rotate(-90 80 80)"
          />
        </svg>

        <!-- Warm Paper Disc (dissolves during morph so the bare portrait lands cleanly in PORTF[O]LIO) -->
        <div class="portrait-loader-disc"></div>

        <img
          src="/assets/marwan-portrait-2026.webp"
          alt=""
          class="portrait-loader-img"
          width="160"
          height="160"
          fetchpriority="high"
        />
      </div>

      <span class="portrait-loader-pct font-mono">
        {{ String(progress).padStart(3, '0') }}%
      </span>
    </div>
  </div>
</template>

<style scoped>
.portrait-loader {
  position: fixed;
  inset: 0;
  z-index: 130;
  display: grid;
  place-items: center;
  pointer-events: none;
}

.portrait-loader-curtain {
  position: absolute;
  inset: 0;
  background: #111214;
  clip-path: inset(0 0 0 0);
  transition: clip-path 0.72s cubic-bezier(0.76, 0, 0.24, 1);
}

.portrait-loader.is-morphing .portrait-loader-curtain {
  clip-path: inset(0 0 100% 0);
}

.portrait-loader-stage {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

/* Important: NO CSS @keyframes on .portrait-loader-mover so inline transform FLIP always works! */
.portrait-loader-mover {
  position: relative;
  width: clamp(132px, 34vw, 176px);
  height: clamp(132px, 34vw, 176px);
  display: grid;
  place-items: center;
  opacity: 0;
  transform: scale(0.84) translate3d(0, 12px, 0);
  transform-origin: center center;
  will-change: transform, opacity;
  transition:
    opacity 0.36s ease,
    transform 0.42s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.portrait-loader.is-entered .portrait-loader-mover {
  opacity: 1;
  transform: scale(1) translate3d(0, 0, 0);
}

.portrait-loader.is-morphing .portrait-loader-mover {
  transition:
    transform 0.72s cubic-bezier(0.76, 0, 0.24, 1),
    opacity 0.35s ease 0.42s;
}

.portrait-loader-ring {
  position: absolute;
  inset: -14px;
  width: calc(100% + 28px);
  height: calc(100% + 28px);
  transition: opacity 0.24s ease, transform 0.3s ease;
}

.portrait-loader.is-morphing .portrait-loader-ring {
  opacity: 0;
  transform: scale(1.12);
}

.portrait-loader-disc {
  position: absolute;
  inset: -4px;
  border-radius: 999px;
  background: #F6F6F4;
  transition: opacity 0.32s ease, transform 0.36s ease;
}

.portrait-loader.is-morphing .portrait-loader-disc {
  opacity: 0;
  transform: scale(0.7);
}

.portrait-loader-img {
  position: relative;
  z-index: 2;
  width: 82%;
  height: 82%;
  object-fit: contain;
}

.portrait-loader-pct {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.2em;
  color: rgba(246, 246, 244, 0.72);
  font-variant-numeric: tabular-nums;
  transition: opacity 0.22s ease, transform 0.24s ease;
}

.portrait-loader.is-morphing .portrait-loader-pct {
  opacity: 0;
  transform: translateY(10px);
}
</style>
