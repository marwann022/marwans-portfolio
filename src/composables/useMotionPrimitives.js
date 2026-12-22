import { onMounted, onUnmounted, ref, watch, nextTick } from 'vue';

export function prefersReducedMotion() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function isFinePointer() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(pointer: fine)').matches;
}

/**
 * Interruptible critically/under-damped spring integrator.
 * Calling setTarget() mid-flight smoothly redirects from current value & velocity.
 */
export function createSpring(initial = 0, { stiffness = 260, damping = 24, precision = 0.001 } = {}) {
  let current = initial;
  let target = initial;
  let velocity = 0;
  let rafId = 0;
  let lastTime = 0;
  let listener = null;

  function step(now) {
    if (!lastTime) lastTime = now;
    const dt = Math.min(0.032, (now - lastTime) / 1000);
    lastTime = now;

    const force = (target - current) * stiffness;
    const damp = -velocity * damping;
    velocity += (force + damp) * dt;
    current += velocity * dt;

    if (Math.abs(target - current) < precision && Math.abs(velocity) < precision) {
      current = target;
      velocity = 0;
      rafId = 0;
      lastTime = 0;
      listener?.(current);
      return;
    }

    listener?.(current);
    rafId = requestAnimationFrame(step);
  }

  return {
    setTarget(next, onUpdate) {
      listener = onUpdate || listener;
      target = next;
      if (prefersReducedMotion()) {
        current = next;
        velocity = 0;
        listener?.(current);
        return;
      }
      if (!rafId) {
        lastTime = 0;
        rafId = requestAnimationFrame(step);
      }
    },
    jump(val) {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
      lastTime = 0;
      current = val;
      target = val;
      velocity = 0;
      listener?.(current);
    },
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
    },
  };
}

/**
 * 05 — Magnetic button pull with 12 — interruptible spring physics.
 */
export function useMagnetic(elRef, { strength = 0.24, maxOffset = 8 } = {}) {
  const springX = createSpring(0, { stiffness: 300, damping: 22 });
  const springY = createSpring(0, { stiffness: 300, damping: 22 });
  let curX = 0;
  let curY = 0;

  function apply() {
    const el = elRef.value?.$el || elRef.value;
    if (!el || !el.style) return;
    el.style.setProperty('--mag-x', `${curX.toFixed(2)}px`);
    el.style.setProperty('--mag-y', `${curY.toFixed(2)}px`);
  }

  function onPointerMove(e) {
    if (prefersReducedMotion() || !isFinePointer()) return;
    const el = elRef.value?.$el || elRef.value;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = Math.max(-maxOffset, Math.min(maxOffset, (e.clientX - (rect.left + rect.width / 2)) * strength));
    const dy = Math.max(-maxOffset, Math.min(maxOffset, (e.clientY - (rect.top + rect.height / 2)) * strength));
    springX.setTarget(dx, (v) => { curX = v; apply(); });
    springY.setTarget(dy, (v) => { curY = v; apply(); });
  }

  function onPointerLeave() {
    springX.setTarget(0, (v) => { curX = v; apply(); });
    springY.setTarget(0, (v) => { curY = v; apply(); });
  }

  onUnmounted(() => {
    springX.destroy();
    springY.destroy();
  });

  return { onPointerMove, onPointerLeave };
}

/**
 * 06 — Mouse spotlight tracker writing --spot-x / --spot-y & --spot-opacity.
 */
export function useSpotlight(elRef) {
  function onPointerMove(e) {
    if (prefersReducedMotion() || !isFinePointer()) return;
    const el = elRef.value?.$el || elRef.value;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', `${(e.clientX - rect.left).toFixed(1)}px`);
    el.style.setProperty('--spot-y', `${(e.clientY - rect.top).toFixed(1)}px`);
    el.style.setProperty('--spot-opacity', '1');
  }

  function onPointerLeave() {
    const el = elRef.value?.$el || elRef.value;
    if (!el) return;
    el.style.setProperty('--spot-opacity', '0');
  }

  return { onPointerMove, onPointerLeave };
}

/**
 * 02 — Sliding tab indicator that smoothly glides between active items in both LTR and RTL.
 */
export function useSlidingIndicator(containerRef, activeKeyGetter, selector = '[data-tab-item]') {
  const style = ref({
    transform: 'translate3d(0px, 0px, 0px)',
    width: '0px',
    height: '0px',
    opacity: 0,
  });

  function measure(overrideEl = null) {
    const container = containerRef.value;
    if (!container) return;
    const activeEl =
      overrideEl ||
      container.querySelector(`${selector}.is-active`) ||
      container.querySelector(`${selector}[aria-pressed="true"]`) ||
      container.querySelector(`${selector}[aria-current="page"]`) ||
      container.querySelector(`${selector}[aria-current="location"]`);

    if (!activeEl) {
      style.value = { ...style.value, opacity: 0 };
      return;
    }

    const cRect = container.getBoundingClientRect();
    const aRect = activeEl.getBoundingClientRect();
    // Physical viewport delta works identically under dir="ltr" and dir="rtl"
    const left = aRect.left - cRect.left;
    const top = aRect.top - cRect.top;

    style.value = {
      transform: `translate3d(${left.toFixed(1)}px, ${top.toFixed(1)}px, 0px)`,
      width: `${aRect.width.toFixed(1)}px`,
      height: `${aRect.height.toFixed(1)}px`,
      opacity: 1,
    };
  }

  const update = () => nextTick(() => requestAnimationFrame(() => measure()));

  watch(activeKeyGetter, update, { immediate: true });

  onMounted(() => {
    update();
    window.addEventListener('resize', update, { passive: true });
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(update).catch(() => {});
    }
  });

  onUnmounted(() => {
    window.removeEventListener('resize', update);
  });

  return {
    indicatorStyle: style,
    measure,
    update,
  };
}
