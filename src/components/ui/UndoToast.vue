<script setup>
import { computed } from 'vue';
import { RotateCcw, X } from 'lucide-vue-next';
import { useI18n } from '@/i18n/index.js';

const { t } = useI18n();

const props = defineProps({
  open: { type: Boolean, default: false },
  message: { type: String, default: '' },
  actionLabel: { type: String, default: '' },
  duration: { type: Number, default: 5500 },
  toastKey: { type: [Number, String], default: 0 },
});

const emit = defineEmits(['undo', 'dismiss']);
const resolvedActionLabel = computed(() => props.actionLabel || t('projects.undoAction'));
</script>

<template>
  <Teleport to="body">
    <Transition name="undo-toast">
      <div
        v-if="open"
        role="status"
        aria-live="polite"
        class="undo-toast fixed left-1/2 bottom-[calc(88px+env(safe-area-inset-bottom,0px))] md:bottom-7 z-[90] -translate-x-1/2 w-[min(92vw,420px)] rounded-2xl bg-ink text-paper border border-paper/15 shadow-2xl overflow-hidden"
      >
        <div class="flex items-center justify-between gap-2 px-3.5 py-2.5">
          <span class="text-[13px] font-semibold tracking-[-0.01em] text-paper/95 truncate">
            {{ message }}
          </span>
          <div class="flex items-center gap-1 shrink-0">
            <button
              type="button"
              data-cursor="action"
              class="motion-press inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-lg bg-paper text-ink text-[12px] font-bold cursor-pointer hover:bg-paper/90"
              @click="emit('undo')"
            >
              <RotateCcw class="w-3.5 h-3.5" :stroke-width="2.2" />
              <span>{{ resolvedActionLabel }}</span>
            </button>
            <button
              type="button"
              :aria-label="t('projects.dismissToast')"
              class="motion-press w-11 h-11 inline-flex items-center justify-center rounded-lg text-paper/70 hover:text-paper hover:bg-paper/10 cursor-pointer"
              @click="emit('dismiss')"
            >
              <X class="w-4 h-4" :stroke-width="2" />
            </button>
          </div>
        </div>
        <div
          :key="toastKey"
          class="undo-toast-bar"
          :style="{ animationDuration: `${duration}ms` }"
          aria-hidden="true"
        ></div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.undo-toast-enter-active {
  transition: transform 0.36s cubic-bezier(0.22, 1.25, 0.36, 1), opacity 0.24s ease;
}
.undo-toast-leave-active {
  transition: transform 0.22s cubic-bezier(0.4, 0, 1, 1), opacity 0.18s ease;
}
.undo-toast-enter-from,
.undo-toast-leave-to {
  opacity: 0;
  transform: translate(-50%, 18px) scale(0.95);
}

.undo-toast-bar {
  height: 2.5px;
  width: 100%;
  background: linear-gradient(90deg, rgba(246, 246, 244, 0.9), rgba(147, 197, 253, 0.95));
  transform-origin: left center;
  animation: undo-countdown linear forwards;
}

@keyframes undo-countdown {
  from { transform: scaleX(1); }
  to { transform: scaleX(0); }
}
</style>
