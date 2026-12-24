<script setup>
import { ref } from 'vue';
import { RouterLink } from 'vue-router';
import { ArrowUpRight, Copy, Check, Send } from 'lucide-vue-next';
import { useMagnetic, useSpotlight } from '@/composables/useMotionPrimitives.js';
import { useI18n } from '@/i18n/index.js';

const { t, lPath } = useI18n();

const EMAIL = 'marwanelgammal0@gmail.com';
const copied = ref(false);
const copyFailed = ref(false);

const cardRef = ref(null);
const briefBtnRef = ref(null);
const copyBtnRef = ref(null);

const spotlight = useSpotlight(cardRef);
const magBrief = useMagnetic(briefBtnRef, { strength: 0.2, maxOffset: 7 });
const magCopy = useMagnetic(copyBtnRef, { strength: 0.2, maxOffset: 7 });

let copyTimer = 0;

async function copyEmail() {
  copyFailed.value = false;
  try {
    await navigator.clipboard.writeText(EMAIL);
    copied.value = true;
    window.clearTimeout(copyTimer);
    copyTimer = window.setTimeout(() => {
      copied.value = false;
    }, 2400);
  } catch {
    copied.value = false;
    copyFailed.value = true;
  }
}
</script>

<template>
  <section class="page-shell pb-16 sm:pb-20" :aria-label="t('homeContact.sectionLabel')" data-reveal>
    <div
      ref="cardRef"
      class="spotlight-surface spotlight-surface--dark rounded-2xl bg-ink text-paper border border-ink p-6 sm:p-10 md:p-12 overflow-hidden relative"
      @pointermove="spotlight.onPointerMove"
      @pointerleave="spotlight.onPointerLeave"
    >
      <div class="relative z-[4] grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 items-end">
        <div>
          <p class="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-paper/60 m-0">
            {{ t('homeContact.kicker') }}
          </p>
          <h2 class="mt-2.5 text-[clamp(30px,4.5vw,52px)] font-extrabold tracking-[-0.04em] leading-[1.08] text-paper m-0">
            {{ t('homeContact.title') }}
          </h2>
          <p class="mt-3 text-[15px] leading-relaxed text-paper/75 max-w-[480px] m-0">
            {{ t('homeContact.subtitle') }}
          </p>
        </div>

        <div class="flex flex-col gap-3 min-w-0">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <RouterLink
              ref="briefBtnRef"
              :to="lPath('/contact')"
              data-cursor="action"
              data-primary-action="true"
              class="motion-press min-h-[52px] px-5 py-3 rounded-xl bg-paper text-ink font-bold text-[14px] inline-flex items-center justify-center gap-2"
              @pointermove="magBrief.onPointerMove"
              @pointerleave="magBrief.onPointerLeave"
            >
              <Send class="w-4 h-4 rtl-flip" :stroke-width="2" />
              <span>{{ t('homeContact.startBrief') }}</span>
            </RouterLink>

            <!-- 07 — Icon Morphing + 08 — Expanding State Feedback -->
            <button
              ref="copyBtnRef"
              type="button"
              data-cursor="action"
              class="motion-press min-h-[52px] px-5 py-3 rounded-xl border text-[14px] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
              :class="copied
                ? 'border-emerald-400/50 bg-emerald-400/15 text-emerald-200'
                : 'border-paper/25 bg-paper/5 text-paper hover:bg-paper/10'"
              @click="copyEmail"
              @pointermove="magCopy.onPointerMove"
              @pointerleave="magCopy.onPointerLeave"
            >
              <span class="icon-morph-wrap w-4 h-4">
                <Transition name="icon-morph" mode="out-in">
                  <Check v-if="copied" key="check" class="w-4 h-4" :stroke-width="2.5" />
                  <Copy v-else key="copy" class="w-4 h-4" :stroke-width="2" />
                </Transition>
              </span>
              <span>{{ copied ? t('homeContact.copied') : t('homeContact.copyEmail') }}</span>
            </button>
          </div>

          <p v-if="copyFailed" role="status" aria-live="polite" class="m-0 text-[12px] text-amber-200">
            {{ t('homeContact.copyFailed') }}
          </p>

          <div class="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-paper/15 font-mono text-[11px] text-paper/80">
            <a
              :href="`mailto:${EMAIL}`"
              class="inline-flex items-center min-h-[44px] break-all select-all text-paper/85 hover:text-paper hover:underline"
            >
              <bdi dir="ltr">{{ EMAIL }}</bdi>
            </a>
            <div class="flex items-center gap-2 shrink-0">
              <a
                href="https://www.linkedin.com/in/marwan-ashraf-ibrahim/"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1 min-h-[44px] px-2 text-paper hover:underline"
              >
                <span>LinkedIn</span>
                <ArrowUpRight class="w-3.5 h-3.5 rtl-flip" />
              </a>
              <a
                href="https://www.behance.net/marwanelgammal0"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1 min-h-[44px] px-2 text-paper hover:underline"
              >
                <span>Behance</span>
                <ArrowUpRight class="w-3.5 h-3.5 rtl-flip" />
              </a>
              <a
                href="https://github.com/marwann022"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1 min-h-[44px] px-2 text-paper hover:underline"
              >
                <span>GitHub</span>
                <ArrowUpRight class="w-3.5 h-3.5 rtl-flip" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
