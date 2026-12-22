<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import { RotateCw } from 'lucide-vue-next';
import { useModalDialog } from '@/composables/useModalDialog.js';
import { uiOverlayState } from '@/composables/useViewState.js';
import { useI18n } from '@/i18n/index.js';

const { t, isRtl } = useI18n();

const props = defineProps({
  isOpen: { type: Boolean, default: false },
  src: { type: String, default: '' },
  alt: { type: String, default: '' },
  caption: { type: String, default: '' },
  hasPrev: { type: Boolean, default: false },
  hasNext: { type: Boolean, default: false },
  counterText: { type: String, default: '' },
});

const emit = defineEmits(['close', 'prev', 'next']);
const dialog = ref(null);
const viewer = ref(null);
const zoom = ref(1);
const loadFailed = ref(false);
const retryTick = ref(0);
const slideDir = ref('slide-next');
const isCoarsePointer = ref(false);

useModalDialog(() => props.isOpen, dialog, () => emit('close'));

const activeSrc = computed(() => {
  if (!props.src) return '';
  if (!retryTick.value) return props.src;
  const sep = props.src.includes('?') ? '&' : '?';
  return `${props.src}${sep}retry=${retryTick.value}`;
});

watch(
  () => props.isOpen,
  (open) => {
    uiOverlayState.modalOpen = open;
  },
  { immediate: true }
);

watch([() => props.src, () => props.isOpen], async () => {
  zoom.value = 1;
  loadFailed.value = false;
  retryTick.value = 0;
  await nextTick();
  viewer.value?.scrollTo({ top: 0, left: 0, behavior: 'instant' });
});

function retryImage() {
  loadFailed.value = false;
  retryTick.value += 1;
}

function goPrev() {
  if (!props.hasPrev) return;
  slideDir.value = 'slide-prev';
  emit('prev');
}

function goNext() {
  if (!props.hasNext) return;
  slideDir.value = 'slide-next';
  emit('next');
}

function handleKeys(event) {
  if (zoom.value !== 1) return;
  if (event.key === 'ArrowLeft') {
    const fn = isRtl.value ? goNext : goPrev;
    if (isRtl.value ? props.hasNext : props.hasPrev) {
      event.preventDefault();
      fn();
    }
  } else if (event.key === 'ArrowRight') {
    const fn = isRtl.value ? goPrev : goNext;
    if (isRtl.value ? props.hasPrev : props.hasNext) {
      event.preventDefault();
      fn();
    }
  }
}

onMounted(() => {
  if (typeof window !== 'undefined' && window.matchMedia) {
    isCoarsePointer.value = window.matchMedia('(pointer: coarse)').matches;
  }
});

onUnmounted(() => {
  uiOverlayState.modalOpen = false;
});
</script>

<template>
  <Teleport to="body">
    <Transition name="image-preview">
      <div
        v-if="isOpen"
        ref="dialog"
        tabindex="-1"
        role="dialog"
        aria-modal="true"
        :aria-label="t('lightbox.dialogLabel')"
        class="image-dialog fixed inset-0 z-[100] bg-ink text-paper flex flex-col gap-2.5 p-3 md:p-6 font-sans"
        @keydown="handleKeys"
      >
        <div class="lightbox-header flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div class="text-sm font-bold flex items-center gap-2">
            <span>{{ t('lightbox.title') }}</span>
            <span v-if="counterText" class="text-paper/80 font-mono text-xs">{{ counterText }}</span>
          </div>
          <button
            type="button"
            class="motion-press min-h-[44px] px-4 border border-paper rounded font-bold cursor-pointer"
            :aria-label="t('lightbox.closeAria')"
            @click="emit('close')"
          >
            {{ t('lightbox.close') }} <span aria-hidden="true">×</span>
          </button>
        </div>

        <div class="lightbox-toolbar flex flex-wrap items-center gap-2 shrink-0" role="group" :aria-label="t('lightbox.controlsLabel')">
          <button type="button" class="preview-control motion-press" :disabled="zoom === 1" :aria-label="t('lightbox.zoomOut')" @click="zoom = Math.max(1, zoom - 0.5)">−</button>
          <button type="button" class="preview-control motion-press" :disabled="zoom === 3" :aria-label="t('lightbox.zoomIn')" @click="zoom = Math.min(3, zoom + 0.5)">+</button>
          <button type="button" class="preview-control motion-press px-3 text-xs" @click="zoom = 1">{{ t('lightbox.fitWidth') }}</button>
          <span class="text-sm tabular-nums font-mono" aria-live="polite">{{ Math.round(zoom * 100) }}%</span>
          <div v-if="hasPrev || hasNext" class="ms-auto flex gap-2">
            <button type="button" class="preview-control motion-press" :disabled="!hasPrev" :aria-label="t('lightbox.prevArtwork')" @click="goPrev">
              <span class="inline-block rtl-flip" aria-hidden="true">←</span>
            </button>
            <button type="button" class="preview-control motion-press" :disabled="!hasNext" :aria-label="t('lightbox.nextArtwork')" @click="goNext">
              <span class="inline-block rtl-flip" aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        <div
          ref="viewer"
          tabindex="0"
          role="region"
          :aria-label="t('lightbox.scrollableRegion')"
          class="flex-1 min-h-0 overflow-auto border border-paper/30 rounded overscroll-contain bg-[#101010]"
        >
          <div v-if="loadFailed" role="alert" class="p-6 flex flex-col items-start gap-3">
            <p class="m-0 text-sm text-paper/90">{{ t('lightbox.loadError') }}</p>
            <button
              type="button"
              class="motion-press inline-flex items-center gap-2 min-h-[44px] px-4 rounded-lg bg-paper text-ink text-xs font-bold cursor-pointer"
              @click="retryImage"
            >
              <RotateCw class="w-3.5 h-3.5" :stroke-width="2.2" />
              <span>{{ t('lightbox.retry') }}</span>
            </button>
          </div>
          <Transition v-else :name="slideDir" mode="out-in">
            <img
              :key="activeSrc"
              :src="activeSrc"
              :alt="alt || caption || t('lightbox.title')"
              :style="{ width: `${zoom * 100}%`, maxWidth: 'none' }"
              class="block h-auto"
              @error="loadFailed = true"
            />
          </Transition>
        </div>

        <div class="lightbox-footer shrink-0 text-sm leading-relaxed text-paper/90">
          <p v-if="caption" class="m-0 mb-1 text-[13px]">{{ caption }}</p>
          <p class="lightbox-hint m-0 text-[12px] text-paper/75">
            {{ isCoarsePointer ? t('lightbox.hintTouch') : t('lightbox.hintKeyboard') }}
          </p>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.preview-control {
  min-width: 44px;
  min-height: 44px;
  border: 1px solid currentColor;
  border-radius: 6px;
  font-weight: 700;
  cursor: pointer;
}
.preview-control:disabled {
  opacity: 0.42;
  cursor: default;
}
.image-preview-enter-active,
.image-preview-leave-active {
  transition: opacity 0.18s ease;
}
.image-preview-enter-from,
.image-preview-leave-to {
  opacity: 0;
}

@media (max-height: 480px) {
  .image-dialog {
    gap: 6px;
    padding: 8px 12px;
  }
  .lightbox-hint {
    display: none;
  }
  .lightbox-footer {
    font-size: 12px;
    line-height: 1.3;
  }
}
</style>
