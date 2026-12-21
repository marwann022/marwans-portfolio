<script setup>
import { ref, onMounted } from 'vue';

const STORAGE_KEY = 'ma-studio-v4-portrait-loader';
const visible = ref(false);
const morphing = ref(false);
const progress = ref(0);
const portraitRef = ref(null);
const morphStyle = ref({});

function beginMorph() {
  const target = document.querySelector('[data-hero-portrait]');
  const source = portraitRef.value;

  if (target && source) {
    const sRect = source.getBoundingClientRect();
    const tRect = target.getBoundingClientRect();

    // Only FLIP-morph if hero portrait is currently visible in the viewport
    if (tRect.width > 0 && tRect.top < window.innerHeight && tRect.bottom > 0) {
      const dx = tRect.left + tRect.width / 2 - (sRect.left + sRect.width / 2);
      const dy = tRect.top + tRect.height / 2 - (sRect.top + sRect.height / 2);
      const scale = tRect.width / sRect.width;

      morphStyle.value = {
        transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`,
      };
    } else {
      morphStyle.value = {
        transform: 'translate3d(0, -24px, 0) scale(0.75)',
        opacity: '0',
      };
    }
  } else {
    morphStyle.value = {
      transform: 'translate3d(0, -24px, 0) scale(0.75)',
      opacity: '0',
    };
  }

  morphing.value = true;

  // Hand off cleanly to the hero portrait right as the FLIP lands
  window.setTimeout(() => {
    document.documentElement.classList.remove('is-loader-morphing');
  }, 620);

  window.setTimeout(() => {
    visible.value = false;
  }, 700);
}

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
  document.documentElement.classList.add('is-loader-morphing');

  const duration = 820;
  const start = performance.now();

  function step(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    progress.value = Math.round(eased * 100);
    if (t < 1) {
      requestAnimationFrame(step);
    } else {
      window.setTimeout(beginMorph, 90);
    }
  }
  requestAnimationFrame(step);
});
</script>

<template>
  <div
    v-if="visible"
    class="portrait-loader"
    :class="{ 'is-morphing': morphing }"
    aria-hidden="true"
  >
    <div class="portrait-loader-backdrop"></div>

    <div class="portrait-loader-stage">
      <div
        ref="portraitRef"
        class="portrait-loader-face"
        :style="morphStyle"
      >
        <img
          src="/assets/marwan-portrait-2026.webp"
          alt=""
          width="180"
          height="180"
          fetchpriority="high"
        />
      </div>

      <div class="portrait-loader-meter">
        <div class="portrait-loader-track">
          <div
            class="portrait-loader-fill"
            :style="{ transform: `scaleX(${progress / 100})` }"
          ></div>
        </div>
        <span class="portrait-loader-pct font-mono">{{ String(progress).padStart(2, '0') }}%</span>
      </div>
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

.portrait-loader-backdrop {
  position: absolute;
  inset: 0;
  background: #F6F6F4;
  transition: opacity 0.56s cubic-bezier(0.4, 0, 0.2, 1);
}

.portrait-loader.is-morphing .portrait-loader-backdrop {
  opacity: 0;
}

.portrait-loader-stage {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.portrait-loader-face {
  width: clamp(132px, 34vw, 184px);
  height: clamp(132px, 34vw, 184px);
  display: flex;
  align-items: center;
  justify-content: center;
  will-change: transform, opacity;
  transform-origin: center center;
  transition:
    transform 0.64s cubic-bezier(0.76, 0, 0.24, 1),
    opacity 0.45s ease;
  animation: loader-face-in 0.42s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}

.portrait-loader-face img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  filter: drop-shadow(0 12px 24px rgba(17, 18, 20, 0.1));
}

.portrait-loader-meter {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  width: 120px;
  transition: opacity 0.22s ease, transform 0.22s ease;
}

.portrait-loader.is-morphing .portrait-loader-meter {
  opacity: 0;
  transform: translateY(8px);
}

.portrait-loader-track {
  width: 100%;
  height: 2px;
  border-radius: 999px;
  background: rgba(17, 18, 20, 0.12);
  overflow: hidden;
}

.portrait-loader-fill {
  width: 100%;
  height: 100%;
  background: #1C3D5A;
  transform-origin: left center;
  will-change: transform;
}

.portrait-loader-pct {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: #5C6069;
  font-variant-numeric: tabular-nums;
}

@keyframes loader-face-in {
  from {
    opacity: 0;
    transform: scale(0.86) translateY(10px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}
</style>
