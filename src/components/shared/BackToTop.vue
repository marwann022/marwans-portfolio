<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import { ArrowUp } from "lucide-vue-next";
import { useMagnetic } from "@/composables/useMotionPrimitives.js";
import { uiOverlayState } from "@/composables/useViewState.js";
import { useI18n } from "@/i18n/index.js";

const { t } = useI18n();
const scrolledEnough = ref(false);
const collidesWithAction = ref(false);
const btnRef = ref(null);
const { onPointerMove, onPointerLeave } = useMagnetic(btnRef, { strength: 0.3, maxOffset: 9 });

const isVisible = computed(
  () =>
    scrolledEnough.value &&
    !uiOverlayState.inputFocused &&
    !uiOverlayState.modalOpen &&
    !collidesWithAction.value
);

function checkOverlap() {
  if (typeof window === "undefined") return;
  scrolledEnough.value = window.scrollY > 420;
  if (!scrolledEnough.value) {
    collidesWithAction.value = false;
    return;
  }
  // On mobile viewports, hide BackToTop if a primary action sits in its corner zone
  if (window.innerWidth < 768) {
    const zoneTop = window.innerHeight - 150;
    const zoneBottom = window.innerHeight - 64;
    const actions = document.querySelectorAll('[data-primary-action="true"]');
    let hit = false;
    for (const el of actions) {
      const r = el.getBoundingClientRect();
      if (r.height > 0 && r.bottom > zoneTop && r.top < zoneBottom) {
        hit = true;
        break;
      }
    }
    collidesWithAction.value = hit;
  } else {
    collidesWithAction.value = false;
  }
}

function scrollToTop() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({
    top: 0,
    behavior: reduced ? "auto" : "smooth",
  });
}

onMounted(() => {
  window.addEventListener("scroll", checkOverlap, { passive: true });
  window.addEventListener("resize", checkOverlap, { passive: true });
  checkOverlap();
});

onUnmounted(() => {
  window.removeEventListener("scroll", checkOverlap);
  window.removeEventListener("resize", checkOverlap);
});
</script>

<template>
  <Transition
    enter-active-class="transition-all duration-300 ease-out"
    enter-from-class="opacity-0 translate-y-4 scale-95"
    enter-to-class="opacity-100 translate-y-0 scale-100"
    leave-active-class="transition-all duration-200 ease-in"
    leave-from-class="opacity-100 translate-y-0 scale-100"
    leave-to-class="opacity-0 translate-y-4 scale-95"
  >
    <button
      v-if="isVisible"
      ref="btnRef"
      @click="scrollToTop"
      @pointermove="onPointerMove"
      @pointerleave="onPointerLeave"
      type="button"
      data-cursor="action"
      :aria-label="t('backToTop.aria')"
      class="back-to-top-btn expand-btn motion-press fixed z-40 h-11 min-w-[44px] px-3.5 inline-flex items-center justify-center bg-ink text-paper rounded-full shadow-lg border border-ink hover:bg-accent hover:border-accent cursor-pointer group"
    >
      <ArrowUp class="w-4 h-4 shrink-0 group-hover:-translate-y-0.5 transition-transform" :stroke-width="2.2" />
      <span class="expand-btn-label text-[12px] font-bold tracking-wide">
        <span>{{ t("backToTop.label") }}</span>
      </span>
    </button>
  </Transition>
</template>

<style scoped>
.back-to-top-btn {
  inset-inline-end: 16px;
  bottom: calc(82px + env(safe-area-inset-bottom, 0px));
}

@media (min-width: 768px) {
  .back-to-top-btn {
    inset-inline-end: 24px;
    bottom: 24px;
  }
}
</style>
