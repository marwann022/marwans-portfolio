<script setup>
import { ref } from 'vue';
import { RouterLink } from 'vue-router';
import { ArrowUpRight, Copy, Check, Send } from 'lucide-vue-next';

const EMAIL = 'marwanelgammal0@gmail.com';
const copied = ref(false);

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(EMAIL);
    copied.value = true;
    setTimeout(() => {
      copied.value = false;
    }, 2200);
  } catch {
    window.location.href = `mailto:${EMAIL}`;
  }
}
</script>

<template>
  <section class="page-shell pb-16 sm:pb-20" aria-label="Contact" data-reveal>
    <div class="rounded-2xl bg-ink text-paper border border-ink p-6 sm:p-10 md:p-12 overflow-hidden relative">
      <div class="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 items-end">
        <div>
          <p class="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-paper/60 m-0">
            04 — CONTACT
          </p>
          <h2 class="mt-2.5 text-[clamp(30px,4.5vw,52px)] font-extrabold tracking-[-0.04em] leading-[1.03] text-paper m-0">
            Have a role or product in mind?
          </h2>
          <p class="mt-3 text-[15px] leading-relaxed text-paper/75 max-w-[480px] m-0">
            Open for Product Design &amp; UI Development roles, or select end-to-end web builds from Figma to production.
          </p>
        </div>

        <div class="flex flex-col gap-3">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <RouterLink
              to="/contact"
              data-cursor="action"
              class="min-h-[52px] px-5 py-3 rounded-xl bg-paper text-ink font-bold text-[14px] inline-flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
            >
              <Send class="w-4 h-4" :stroke-width="2" />
              <span>Start a Brief</span>
            </RouterLink>

            <button
              type="button"
              data-cursor="action"
              class="min-h-[52px] px-5 py-3 rounded-xl border border-paper/25 bg-paper/5 text-paper font-semibold text-[14px] inline-flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98] transition-all hover:bg-paper/10"
              @click="copyEmail"
            >
              <Check v-if="copied" class="w-4 h-4" :stroke-width="2.4" />
              <Copy v-else class="w-4 h-4" :stroke-width="2" />
              <span>{{ copied ? 'Email Copied' : 'Copy Email' }}</span>
            </button>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-paper/15 font-mono text-[11px] text-paper/70">
            <span class="truncate">{{ EMAIL }}</span>
            <div class="flex items-center gap-4 shrink-0">
              <a
                href="https://www.linkedin.com/in/marwan-ashraf-ibrahim/"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1 text-paper hover:underline"
              >
                <span>LinkedIn</span>
                <ArrowUpRight class="w-3.5 h-3.5" />
              </a>
              <a
                href="https://github.com/marwann022"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1 text-paper hover:underline"
              >
                <span>GitHub</span>
                <ArrowUpRight class="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
