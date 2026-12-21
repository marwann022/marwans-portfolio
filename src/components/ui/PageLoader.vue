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
const metaRef = ref(null);

// Ring lives in a 200x200 viewBox (~1:1 with the rendered 172-216px SVG) and sits ~12px outside the paper disc
const RING_RADIUS = 96;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
const EASE = 'cubic-bezier(0.76, 0, 0.24, 1)';

let rafId = 0;
let timers = [];
let finished = false;

if (typeof document !== 'undefined') {
  // is-loader-morphing: hides the hero portrait until the loader portrait lands in its spot
  // is-loader-intro: holds hero copy below its resting position until the curtain lifts
  document.documentElement.classList.add('is-loader-morphing', 'is-loader-intro');
  document.body.style.overflow = 'hidden';
}

function removeBootLoader() {
  if (typeof document === 'undefined') return;
  document.getElementById('boot-loader')?.remove();
}

function schedule(fn, ms) {
  const id = window.setTimeout(fn, ms);
  timers.push(id);
  return id;
}

function releaseHero() {
  document.documentElement.classList.remove('is-loader-intro');
}

function cleanup() {
  if (finished) return;
  finished = true;
  if (rafId) cancelAnimationFrame(rafId);
  timers.forEach((id) => window.clearTimeout(id));
  timers = [];
  removeBootLoader();
  if (typeof document !== 'undefined') {
    document.documentElement.classList.remove('is-loader-morphing', 'is-loader-intro');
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

// Reloads of the homepage (no hash) must start at the top so the portrait lands in PORTF[O]LIO
function forceHomeTop() {
  if (typeof window === 'undefined') return;
  if (window.location.pathname !== '/' || window.location.hash) return;
  if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
  if (window.scrollY !== 0 || document.documentElement.scrollTop !== 0) {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }
}

function beginMorph(reducedMotion) {
  if (finished) return;
  morphing.value = true;
  document.body.style.overflow = '';
  forceHomeTop();

  if (reducedMotion) {
    document.documentElement.classList.remove('is-loader-morphing');
    releaseHero();
    const fadeAnim = safeAnimate(rootRef.value, [{ opacity: 1 }, { opacity: 0 }], {
      duration: 400,
      easing: 'ease-out',
    });
    if (fadeAnim) fadeAnim.onfinish = cleanup;
    else schedule(cleanup, 420);
    return;
  }

  const mover = portraitWrapRef.value;
  const img = portraitImgRef.value;
  const target = document.querySelector('[data-hero-portrait]');
  const morphDuration = 900;

  // Measure BEFORE anything moves so the FLIP landing is pixel-exact
  const imgRect = img?.getBoundingClientRect();
  const tRect = target?.getBoundingClientRect();
  const canLand =
    mover &&
    imgRect &&
    tRect &&
    imgRect.width > 0 &&
    tRect.width > 0 &&
    tRect.top < window.innerHeight &&
    tRect.bottom > 0;

  // 1. Ring, disc and caption dissolve
  safeAnimate(
    ringRef.value,
    [
      { opacity: 1, transform: 'scale(1) rotate(0deg)' },
      { opacity: 0, transform: 'scale(1.18) rotate(40deg)' },
    ],
    { duration: 360, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' }
  );
  safeAnimate(
    discRef.value,
    [
      { opacity: 1, transform: 'scale(1)' },
      { opacity: 0, transform: 'scale(0.6)' },
    ],
    { duration: 420, delay: 60, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' }
  );
  safeAnimate(
    metaRef.value,
    [
      { opacity: 1, transform: 'translate3d(0, 0, 0)' },
      { opacity: 0, transform: 'translate3d(0, 14px, 0)' },
    ],
    { duration: 260, easing: 'ease-in' }
  );

  // 2. Curtain lifts with a soft curved trailing edge (::after), fully clearing the viewport
  safeAnimate(
    curtainRef.value,
    [
      { transform: 'translate3d(0, 0, 0)' },
      { transform: 'translate3d(0, -120%, 0)' },
    ],
    { duration: morphDuration + 100, delay: 80, easing: EASE }
  );

  // 3. Hero copy rises in while the curtain clears
  schedule(releaseHero, 220);

  if (canLand) {
    const dx = tRect.left + tRect.width / 2 - (imgRect.left + imgRect.width / 2);
    const dy = tRect.top + tRect.height / 2 - (imgRect.top + imgRect.height / 2);
    const scale = tRect.width / imgRect.width;

    const morphAnim = safeAnimate(
      mover,
      [
        { transform: 'translate3d(0, 0, 0) scale(1)' },
        { transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${scale.toFixed(4)})` },
      ],
      { duration: morphDuration, delay: 60, easing: EASE }
    );

    const finishLanding = () => {
      // Hand off to the real hero portrait, then fade the clone away
      document.documentElement.classList.remove('is-loader-morphing');
      const settleAnim = safeAnimate(mover, [{ opacity: 1 }, { opacity: 0 }], {
        duration: 160,
        easing: 'ease-out',
      });
      if (settleAnim) settleAnim.onfinish = cleanup;
      else schedule(cleanup, 180);
    };

    if (morphAnim) morphAnim.onfinish = finishLanding;
    else schedule(finishLanding, morphDuration + 60);
  } else {
    // No visible hero target (other routes / anchors): portrait drifts up and fades out
    document.documentElement.classList.remove('is-loader-morphing');
    safeAnimate(
      mover,
      [
        { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
        { opacity: 0, transform: 'translate3d(0, -48px, 0) scale(0.8)' },
      ],
      { duration: 560, easing: EASE }
    );
    // Wait for the curtain to fully clear before unmounting
    schedule(cleanup, morphDuration + 220);
  }
}

onMounted(() => {
  if (typeof window === 'undefined') return;
  forceHomeTop();

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const duration = reducedMotion ? 900 : 1300;
  let start = null;

  // Failsafe so a backgrounded tab can never stay locked behind the loader
  schedule(cleanup, 4500);

  function step(now) {
    if (finished) return;
    if (start === null) {
      start = now;
      // Swap the static #boot-loader for this component only once it has painted
      removeBootLoader();
    }
    const t = Math.min(1, Math.max(0, (now - start) / duration));
    const eased = 1 - Math.pow(1 - t, 3);
    progress.value = Math.round(eased * 100);
    if (t < 1) rafId = requestAnimationFrame(step);
    else schedule(() => beginMorph(reducedMotion), 220);
  }

  rafId = requestAnimationFrame(step);
});

onUnmounted(cleanup);
</script>

<template>
  <Teleport to="body">
    <div
      v-if="visible"
      ref="rootRef"
      class="portrait-loader"
      :class="{ 'is-morphing': morphing }"
      aria-hidden="true"
    >
      <div ref="curtainRef" class="portrait-loader-curtain">
        <div class="portrait-loader-grid"></div>
      </div>

      <div class="portrait-loader-stage">
        <div ref="portraitWrapRef" class="portrait-loader-mover">
          <svg ref="ringRef" class="portrait-loader-ring" viewBox="0 0 200 200" fill="none">
            <circle
              cx="100"
              cy="100"
              :r="RING_RADIUS"
              stroke="rgba(246, 246, 244, 0.14)"
              stroke-width="1.5"
            />
            <circle
              cx="100"
              cy="100"
              :r="RING_RADIUS"
              stroke="#F6F6F4"
              stroke-width="2.5"
              stroke-linecap="round"
              :stroke-dasharray="RING_CIRCUMFERENCE"
              :stroke-dashoffset="RING_CIRCUMFERENCE * (1 - progress / 100)"
              transform="rotate(-90 100 100)"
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

        <div ref="metaRef" class="portrait-loader-meta">
          <span class="portrait-loader-name">Marwan Elgammal</span>
          <span class="portrait-loader-pct font-mono">
            <span class="portrait-loader-role">Portfolio · 2026</span>
            <span class="portrait-loader-dot"></span>
            <span>{{ String(progress).padStart(3, '0') }}%</span>
          </span>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style>
/* Unscoped on purpose: the loader is teleported to <body> and styles must win before app CSS loads */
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

/* Soft curved trailing edge while the curtain lifts */
.portrait-loader-curtain::after {
  content: '';
  position: absolute;
  left: -15%;
  right: -15%;
  top: calc(100% - 1px);
  height: 18vh;
  background: #111214;
  border-radius: 0 0 50% 50% / 0 0 100% 100%;
}

/* Same graph-paper grid as the hero, inverted, so the hand-off feels continuous */
.portrait-loader-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, rgba(246, 246, 244, 0.045) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(246, 246, 244, 0.045) 1px, transparent 1px);
  background-size: 36px 36px;
  mask-image: radial-gradient(ellipse 70% 60% at 50% 50%, #000 30%, transparent 100%);
  -webkit-mask-image: radial-gradient(ellipse 70% 60% at 50% 50%, #000 30%, transparent 100%);
}

.portrait-loader-stage {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 40px;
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
  inset: -20px;
  width: calc(100% + 40px);
  height: calc(100% + 40px);
  overflow: visible;
  will-change: transform, opacity;
}

.portrait-loader-ring circle:last-child {
  transition: stroke-dashoffset 80ms linear;
}

.portrait-loader-disc {
  position: absolute;
  inset: -4px;
  border-radius: 999px;
  background: #F6F6F4;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
  will-change: transform, opacity;
}

.portrait-loader-img {
  position: relative;
  z-index: 2;
  width: 82%;
  height: 82%;
  object-fit: contain;
}

.portrait-loader-meta {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  will-change: transform, opacity;
  animation: portrait-loader-meta-in 0.6s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}

.portrait-loader-name {
  font-family: 'Urbanist', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  font-size: 18px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: #F6F6F4;
}

.portrait-loader-pct {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: rgba(246, 246, 244, 0.6);
  font-variant-numeric: tabular-nums;
}

.portrait-loader-dot {
  width: 4px;
  height: 4px;
  border-radius: 999px;
  background: #6E8BA6;
}

@keyframes portrait-loader-meta-in {
  from { opacity: 0; transform: translate3d(0, 10px, 0); }
  to { opacity: 1; transform: translate3d(0, 0, 0); }
}

@media (prefers-reduced-motion: reduce) {
  .portrait-loader-meta { animation: none; }
}
</style>
