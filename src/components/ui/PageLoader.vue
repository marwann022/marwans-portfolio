<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const visible = ref(true);
const morphing = ref(false);
const progress = ref(0);

const rootRef = ref(null);
const curtainRef = ref(null);
const portraitWrapRef = ref(null);
const portraitImgRef = ref(null);
const ringRef = ref(null);
const discRef = ref(null);
const pctRef = ref(null);

const RING_RADIUS = 72;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

let rafId = 0;
let timers = [];
let finished = false;

if (typeof document !== 'undefined') {
  document.documentElement.classList.add('is-loader-morphing');
  document.body.style.overflow = 'hidden';
}

function removeBootLoader() {
  if (typeof document === 'undefined') return;
  const boot = document.getElementById('boot-loader');
  if (boot) boot.remove();
}

function schedule(fn, ms) {
  const id = window.setTimeout(fn, ms);
  timers.push(id);
  return id;
}

function cleanup() {
  if (finished) return;
  finished = true;
  if (rafId) cancelAnimationFrame(rafId);
  timers.forEach((id) => window.clearTimeout(id));
  timers = [];
  removeBootLoader();
  if (typeof document !== 'undefined') {
    document.documentElement.classList.remove('is-loader-morphing');
    document.body.style.overflow = '';
  }
  visible.value = false;
}

function safeAnimate(el, keyframes, options) {
  if (!el || typeof el.animate !== 'function') return null;
  try {
    return el.animate(keyframes, { fill: 'forwards', ...options });
  } catch {
    return null;
  }
}

function beginMorph(reducedMotion) {
  if (finished) return;
  morphing.value = true;

  if (typeof document !== 'undefined') {
    document.body.style.overflow = '';
  }

  // Respect Reduced Motion without skipping the loader: calm fade-out
  if (reducedMotion) {
    document.documentElement.classList.remove('is-loader-morphing');
    const fadeAnim = safeAnimate(
      rootRef.value,
      [{ opacity: 1 }, { opacity: 0 }],
      { duration: 400, easing: 'ease-out' }
    );
    if (fadeAnim) {
      fadeAnim.onfinish = cleanup;
    } else {
      schedule(cleanup, 420);
    }
    return;
  }

  const target = document.querySelector('[data-hero-portrait]');
  const mover = portraitWrapRef.value;
  const img = portraitImgRef.value;
  const easing = 'cubic-bezier(0.76, 0, 0.24, 1)';
  const morphDuration = 760;

  // 1. Dissolve ring, disc, and percentage counter cleanly
  safeAnimate(
    ringRef.value,
    [
      { opacity: 1, transform: 'scale(1)' },
      { opacity: 0, transform: 'scale(1.14)' },
    ],
    { duration: 240, easing: 'ease-out' }
  );
  safeAnimate(
    discRef.value,
    [
      { opacity: 1, transform: 'scale(1)' },
      { opacity: 0, transform: 'scale(0.68)' },
    ],
    { duration: 300, easing: 'ease-out' }
  );
  safeAnimate(
    pctRef.value,
    [
      { opacity: 1, transform: 'translate3d(0, 0, 0)' },
      { opacity: 0, transform: 'translate3d(0, 10px, 0)' },
    ],
    { duration: 220, easing: 'ease-out' }
  );

  // 2. Lift the dark curtain smoothly upward (GPU-composited on iOS Safari & Chrome)
  safeAnimate(
    curtainRef.value,
    [
      { transform: 'translate3d(0, 0, 0)' },
      { transform: 'translate3d(0, -100%, 0)' },
    ],
    { duration: morphDuration, easing }
  );

  // 3. Measure actual portrait <img> vs [data-hero-portrait] for pixel-exact FLIP landing
  const imgRect = img ? img.getBoundingClientRect() : mover?.getBoundingClientRect();
  const tRect = target ? target.getBoundingClientRect() : null;
  const hasVisibleHeroTarget =
    tRect &&
    imgRect &&
    imgRect.width > 0 &&
    tRect.width > 0 &&
    tRect.top < window.innerHeight &&
    tRect.bottom > 0;

  if (mover && hasVisibleHeroTarget) {
    const dx = tRect.left + tRect.width / 2 - (imgRect.left + imgRect.width / 2);
    const dy = tRect.top + tRect.height / 2 - (imgRect.top + imgRect.height / 2);
    const scale = tRect.width / imgRect.width;

    const morphAnim = safeAnimate(
      mover,
      [
        { transform: 'translate3d(0, 0, 0) scale(1)' },
        {
          transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`,
        },
      ],
      { duration: morphDuration, easing }
    );

    const finishLanding = () => {
      document.documentElement.classList.remove('is-loader-morphing');
      const settleAnim = safeAnimate(
        mover,
        [{ opacity: 1 }, { opacity: 0 }],
        { duration: 140, easing: 'ease-out' }
      );
      if (settleAnim) {
        settleAnim.onfinish = cleanup;
      } else {
        schedule(cleanup, 150);
      }
    };

    if (morphAnim) {
      morphAnim.onfinish = finishLanding;
    } else {
      schedule(finishLanding, morphDuration);
    }
  } else {
    document.documentElement.classList.remove('is-loader-morphing');
    const exitAnim = safeAnimate(
      mover,
      [
        { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
        { opacity: 0, transform: 'translate3d(0, -36px, 0) scale(0.76)' },
      ],
      { duration: 480, easing }
    );
    if (exitAnim) {
      exitAnim.onfinish = () => schedule(cleanup, 260);
    } else {
      schedule(cleanup, morphDuration + 60);
    }
  }
}

onMounted(() => {
  if (typeof window === 'undefined') return;

  // On home page reload without an anchor hash, reset scroll to top so PORTF[face]LIO is always in view for the morph
  if (window.location.pathname === '/' && !window.location.hash) {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const duration = reducedMotion ? 950 : 1200;
  let start = null;

  // Failsafe so a backgrounded tab can never stay locked behind the loader
  schedule(cleanup, 4000);

  function step(now) {
    if (finished) return;
    if (start === null) {
      start = now;
      // Remove static #boot-loader only after PageLoader has painted its first frame
      removeBootLoader();
    }
    const t = Math.min(1, Math.max(0, (now - start) / duration));
    const eased = 1 - Math.pow(1 - t, 3);
    progress.value = Math.round(eased * 100);
    if (t < 1) {
      rafId = requestAnimationFrame(step);
    } else {
      schedule(() => beginMorph(reducedMotion), 180);
    }
  }

  rafId = requestAnimationFrame(step);
});

onUnmounted(() => {
  cleanup();
});
</script>

<template>
  <Teleport to="body">
    <div
      v-if="visible"
      ref="rootRef"
      class="portrait-loader"
      :class="{ 'is-morphing': morphing }"
      style="position: fixed; inset: 0; z-index: 99999; display: grid; place-items: center;"
      aria-hidden="true"
    >
      <div
        ref="curtainRef"
        class="portrait-loader-curtain"
        style="position: absolute; inset: 0; background: #111214;"
      ></div>

      <div class="portrait-loader-stage">
        <div ref="portraitWrapRef" class="portrait-loader-mover">
          <svg
            ref="ringRef"
            class="portrait-loader-ring"
            viewBox="0 0 160 160"
            fill="none"
          >
            <circle
              cx="80"
              cy="80"
              :r="RING_RADIUS"
              stroke="rgba(246, 246, 244, 0.16)"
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

          <div ref="discRef" class="portrait-loader-disc"></div>

          <img
            ref="portraitImgRef"
            src="/assets/marwan-portrait-2026.webp"
            alt=""
            class="portrait-loader-img"
            width="160"
            height="160"
            fetchpriority="high"
            decoding="sync"
          />
        </div>

        <span ref="pctRef" class="portrait-loader-pct font-mono">
          {{ String(progress).padStart(3, '0') }}%
        </span>
      </div>
    </div>
  </Teleport>
</template>

<style>
.portrait-loader {
  position: fixed;
  inset: 0;
  z-index: 99999;
  display: grid;
  place-items: center;
  pointer-events: auto;
}

.portrait-loader.is-morphing {
  pointer-events: none;
}

.portrait-loader-curtain {
  position: absolute;
  inset: 0;
  background: #111214;
  will-change: transform;
}

.portrait-loader-stage {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.portrait-loader-mover {
  position: relative;
  width: clamp(132px, 34vw, 176px);
  height: clamp(132px, 34vw, 176px);
  display: grid;
  place-items: center;
  transform-origin: center center;
  will-change: transform, opacity;
}

.portrait-loader-ring {
  position: absolute;
  inset: -14px;
  width: calc(100% + 28px);
  height: calc(100% + 28px);
  will-change: transform, opacity;
}

.portrait-loader-disc {
  position: absolute;
  inset: -4px;
  border-radius: 999px;
  background: #F6F6F4;
  will-change: transform, opacity;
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
  color: rgba(246, 246, 244, 0.78);
  font-variant-numeric: tabular-nums;
  will-change: transform, opacity;
}
</style>
