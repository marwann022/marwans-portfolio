import { nextTick } from 'vue';

export function supportsViewTransition() {
  return typeof document !== 'undefined'
    && typeof document.startViewTransition === 'function'
    && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// One shared 320ms timeline from the project card into the case study hero.
// Reduced motion skips the transition entirely rather than shortening it.
export async function pushWithTransition(router, to) {
  if (!supportsViewTransition()) return router.push(to);
  const transition = document.startViewTransition(async () => {
    await router.push(to);
    await nextTick();
  });
  try { await transition.finished; } catch { /* interrupted navigation */ }
}

export function prefetchImage(src) {
  const run = () => { const image = new Image(); image.src = src; };
  if ('requestIdleCallback' in window) window.requestIdleCallback(run, { timeout: 2000 });
  else setTimeout(run, 800);
}
