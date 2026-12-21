<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { ArrowUp } from "lucide-vue-next";
import { useMagnetic } from "@/composables/useMotionPrimitives.js";

const isVisible = ref(false);
const btnRef = ref(null);
const { onPointerMove, onPointerLeave } = useMagnetic(btnRef, { strength: 0.3, maxOffset: 9 });

function checkScroll() {
  isVisible.value = window.scrollY > 400;
}

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

onMounted(() => {
  window.addEventListener("scroll", checkScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener("scroll", checkScroll);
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
      aria-label="Back to top of page"
      class="expand-btn motion-press fixed bottom-[82px] right-4 md:bottom-6 md:right-6 z-40 h-11 min-w-[44px] px-3.5 inline-flex items-center justify-center bg-ink text-paper rounded-full shadow-lg border border-ink hover:bg-accent hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-accent cursor-pointer group"
    >
      <ArrowUp class="w-4 h-4 shrink-0 group-hover:-translate-y-0.5 transition-transform" :stroke-width="2.2" />
      <span class="expand-btn-label text-[12px] font-bold tracking-wide">
        <span>Top</span>
      </span>
    </button>
  </Transition>
</template>
