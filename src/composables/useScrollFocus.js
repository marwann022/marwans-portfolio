import { onMounted, onUnmounted } from 'vue';

/**
 * Scroll-driven active card focus for touch/mobile viewports.
 * Highlights the card currently in the eye-level center band while scrolling
 * so mobile visitors get clear visual feedback without relying on hover.
 */
export function useScrollFocus(getElements) {
  let observer = null;

  function setup() {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    const isTouchOrMobile =
      window.matchMedia('(hover: none)').matches ||
      window.matchMedia('(max-width: 767px)').matches;

    if (!isTouchOrMobile) return;

    const elements = getElements().filter(Boolean);
    if (!elements.length) return;

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-scroll-active', 'true');
          } else {
            entry.target.removeAttribute('data-scroll-active');
          }
        });
      },
      {
        rootMargin: '-22% 0px -32% 0px',
        threshold: 0.2,
      }
    );

    elements.forEach((el) => observer.observe(el));
  }

  onMounted(setup);

  onUnmounted(() => {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
  });
}
