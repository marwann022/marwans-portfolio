<script setup>
import { RouterLink } from 'vue-router';
import { ArrowLeft, FolderKanban } from 'lucide-vue-next';
import { useI18n } from '@/i18n/index.js';

const { t, lPath } = useI18n();
</script>

<template>
  <main id="main-content" tabindex="-1" class="min-h-[calc(100vh-82px)] p-5 md:px-[7vw] py-24 flex flex-col justify-center bg-paper font-sans">
    <p class="font-mono font-bold text-[12px] tracking-[0.05em] uppercase m-0 text-ink/70">{{ t('notFound.kicker') }}</p>
    <h1 class="text-[clamp(40px,7vw,88px)] leading-[1.08] tracking-[-0.03em] my-6 font-extrabold text-ink">
      {{ t('notFound.titleLine1') }}<br />
      <span class="font-serif italic font-normal text-ink/85">{{ t('notFound.titleAccent') }}</span>
    </h1>
    <p class="text-[17px] md:text-[19px] max-w-[480px] mb-8 leading-[1.6] tracking-[-0.01em] text-ink/80 font-medium m-0">
      {{ t('notFound.body') }}
    </p>
    <div class="flex flex-wrap items-center gap-3">
      <RouterLink
        :to="lPath('/')"
        class="motion-press min-h-[44px] px-5 py-2.5 rounded-full bg-ink text-paper font-sans text-[14px] font-bold inline-flex items-center gap-2 hover:opacity-90 transition-opacity"
      >
        <ArrowLeft class="w-4 h-4 rtl-flip" :stroke-width="2" />
        <span>{{ t('notFound.backHome') }}</span>
      </RouterLink>
      <RouterLink
        :to="lPath('/projects')"
        class="motion-press min-h-[44px] px-5 py-2.5 rounded-full border border-line bg-surface text-ink font-sans text-[14px] font-semibold inline-flex items-center gap-2 hover:border-ink transition-colors"
      >
        <FolderKanban class="w-4 h-4" :stroke-width="2" />
        <span>{{ t('notFound.backProjects') }}</span>
      </RouterLink>
    </div>
  </main>
</template>
