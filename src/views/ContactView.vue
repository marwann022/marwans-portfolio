<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import {
  Copy,
  Check,
  Download,
  ArrowUpRight,
  Briefcase,
  Layers,
  SearchCheck,
  MessageSquare,
  Send,
  FileText,
  Mail,
} from 'lucide-vue-next';
import { contactDraftState, uiOverlayState } from '@/composables/useViewState.js';
import { useI18n } from '@/i18n/index.js';

const { t, locale } = useI18n();
const EMAIL = 'marwanelgammal0@gmail.com';

// Live Cairo local time (no hardcoded seasonal EET abbreviation or unverified response-time claim)
const cairoTime = ref('');
let clockTimer = null;

function updateClock() {
  try {
    cairoTime.value = new Intl.DateTimeFormat(locale.value === 'ar' ? 'ar-EG' : 'en-GB', {
      timeZone: 'Africa/Cairo',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    cairoTime.value = new Date().toTimeString().slice(0, 5);
  }
}

const intentMeta = [
  { id: 'role', num: '01', icon: Briefcase },
  { id: 'project', num: '02', icon: Layers },
  { id: 'audit', num: '03', icon: SearchCheck },
  { id: 'hello', num: '04', icon: MessageSquare },
];

const timelineIds = ['immediate', 'thisMonth', 'nextQuarter', 'flexible'];

const intents = computed(() =>
  intentMeta.map((item) => {
    const loc = t(`contact.intents.${item.id}`) || {};
    return {
      ...item,
      label: loc.label || '',
      sub: loc.sub || '',
      subjectPrefix: loc.subjectPrefix || '',
      placeholder: loc.placeholder || '',
      defaultMessage: loc.defaultMessage || '',
    };
  })
);

const timelines = computed(() =>
  timelineIds.map((id) => ({
    id,
    label: t(`contact.timelines.${id}`),
  }))
);

const activeIntent = computed(
  () => intents.value.find((item) => item.id === contactDraftState.selectedIntentId) || intents.value[0]
);

const activeTimelineObj = computed(
  () => timelines.value.find((item) => item.id === contactDraftState.selectedTimeline) || null
);

function toggleTimeline(id) {
  contactDraftState.selectedTimeline = contactDraftState.selectedTimeline === id ? '' : id;
}

const composedSubject = computed(() => {
  const orgPart = contactDraftState.senderOrg.trim() ? ` — ${contactDraftState.senderOrg.trim()}` : '';
  return `[${activeIntent.value.subjectPrefix}]${orgPart}`;
});

const composedBody = computed(() => {
  const message = contactDraftState.note.trim() || activeIntent.value.defaultMessage;
  const lines = [
    t('contact.emailGreeting'),
    '',
    message,
    '',
    `${t('contact.emailTopicLine')} ${activeIntent.value.label}`,
  ];

  if (activeTimelineObj.value) {
    lines.push(`${t('contact.emailTimelineLine')} ${activeTimelineObj.value.label}`);
  }

  const name = contactDraftState.senderName.trim();
  const org = contactDraftState.senderOrg.trim();
  if (name || org) {
    const senderText = name && org ? `${name} (${org})` : name || org;
    lines.push(`${t('contact.emailSenderLine')} ${senderText}`);
  }

  return lines.join('\n');
});

const mailtoHref = computed(() => {
  const subject = encodeURIComponent(composedSubject.value);
  const body = encodeURIComponent(composedBody.value);
  return `mailto:${EMAIL}?subject=${subject}&body=${body}`;
});

const copiedEmail = ref(false);
const copiedBrief = ref(false);
const copyFailed = ref(false);

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(EMAIL);
    copyFailed.value = false;
    copiedEmail.value = true;
    window.setTimeout(() => {
      copiedEmail.value = false;
    }, 2400);
  } catch {
    copiedEmail.value = false;
    copyFailed.value = true;
  }
}

async function copyBrief() {
  try {
    await navigator.clipboard.writeText(`${composedSubject.value}\n\n${composedBody.value}`);
    copyFailed.value = false;
    copiedBrief.value = true;
    window.setTimeout(() => {
      copiedBrief.value = false;
    }, 2400);
  } catch {
    copiedBrief.value = false;
    copyFailed.value = true;
  }
}

function onInputFocus(event) {
  uiOverlayState.inputFocused = true;
  if (typeof window !== 'undefined' && window.innerWidth < 768) {
    window.setTimeout(() => {
      event.target?.scrollIntoView?.({ behavior: 'smooth', block: 'center' });
    }, 180);
  }
}

function onInputBlur() {
  uiOverlayState.inputFocused = false;
}

function onKeyDown(e) {
  const target = e.target;
  const tag = target?.tagName;
  if (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    target?.isContentEditable ||
    uiOverlayState.modalOpen ||
    document.querySelector('[role="dialog"]') ||
    e.metaKey ||
    e.ctrlKey ||
    e.altKey
  ) {
    return;
  }
  if (e.key === 'c' || e.key === 'C') {
    copyEmail();
  }
}

const directChannels = computed(() => [
  {
    num: '01',
    name: t('contact.channels.linkedin.name'),
    handle: '/in/marwan-ashraf-ibrahim',
    meta: t('contact.channels.linkedin.meta'),
    href: 'https://www.linkedin.com/in/marwan-ashraf-ibrahim/',
    external: true,
  },
  {
    num: '02',
    name: t('contact.channels.behance.name'),
    handle: '/marwanelgammal0',
    meta: t('contact.channels.behance.meta'),
    href: 'https://www.behance.net/marwanelgammal0',
    external: true,
  },
  {
    num: '03',
    name: t('contact.channels.github.name'),
    handle: '@marwann022',
    meta: t('contact.channels.github.meta'),
    href: 'https://github.com/marwann022',
    external: true,
  },
  {
    num: '04',
    name: t('contact.channels.resume.name'),
    handle: t('contact.channels.resume.handle'),
    meta: t('contact.channels.resume.meta'),
    href: '/Marwan_Elgammal_CV.pdf',
    download: 'Marwan_Elgammal_CV.pdf',
    external: false,
  },
]);

onMounted(() => {
  updateClock();
  clockTimer = window.setInterval(updateClock, 30000);
  window.addEventListener('keydown', onKeyDown);
});

onUnmounted(() => {
  if (clockTimer) window.clearInterval(clockTimer);
  window.removeEventListener('keydown', onKeyDown);
  uiOverlayState.inputFocused = false;
});
</script>

<template>
  <main id="main-content" tabindex="-1" class="min-h-[calc(100vh-76px)] bg-paper font-sans text-ink">
    <div id="contact" class="page-shell py-7 sm:py-12 md:py-16 space-y-10 sm:space-y-14">
      <section class="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-6 lg:gap-8 items-end border-b border-line pb-8 sm:pb-10">
        <div class="min-w-0">
          <p class="font-mono text-[11px] font-bold uppercase tracking-widest text-accent m-0">
            {{ t('contact.kicker') }}
          </p>
          <h1 class="mt-2.5 text-[clamp(34px,6vw,78px)] font-extrabold tracking-[-0.045em] leading-[1.04] text-ink m-0">
            {{ t('contact.title') }}
          </h1>
        </div>

        <div class="space-y-3 min-w-0">
          <p class="text-[15px] leading-relaxed text-muted m-0">
            {{ t('contact.intro') }}
          </p>

          <div class="rounded-xl border border-line bg-surface p-3 space-y-2.5">
            <div class="font-mono text-[13px] sm:text-[14px] font-bold text-ink break-all select-all">
              <bdi dir="ltr">{{ EMAIL }}</bdi>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <a
                :href="`mailto:${EMAIL}`"
                data-cursor="action"
                class="motion-press flex-1 min-w-[130px] min-h-[44px] px-3.5 py-2 rounded-lg bg-ink text-paper text-[13px] font-bold inline-flex items-center justify-center gap-1.5 hover:opacity-90"
              >
                <Mail class="w-3.5 h-3.5 shrink-0" :stroke-width="2" />
                <span>{{ t('contact.emailDirectly') }}</span>
              </a>
              <button
                type="button"
                data-cursor="action"
                :aria-label="t('contact.copyEmailAria', { email: EMAIL })"
                class="motion-press min-h-[44px] px-3.5 py-2 rounded-lg border border-line bg-surface-2 text-ink text-[13px] font-bold inline-flex items-center justify-center gap-1.5 hover:border-ink cursor-pointer"
                @click="copyEmail"
              >
                <Check v-if="copiedEmail" class="w-3.5 h-3.5 text-accent" :stroke-width="2.5" />
                <Copy v-else class="w-3.5 h-3.5" :stroke-width="2" />
                <span>{{ copiedEmail ? t('contact.copied') : t('contact.copy') }}</span>
                <kbd v-if="!copiedEmail" class="hidden lg:inline-block ms-1 px-1.5 py-0.5 text-[10px] rounded border border-line bg-surface text-muted">C</kbd>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section class="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 items-start">
        <div class="space-y-8 min-w-0">
          <fieldset class="border-0 p-0 m-0">
            <legend class="w-full flex items-center justify-between mb-3 p-0">
              <span class="font-mono text-[11px] font-bold uppercase tracking-widest text-muted">{{ t('contact.stepTopic') }}</span>
              <span class="font-mono text-[11px] text-accent font-semibold">{{ activeIntent.label }}</span>
            </legend>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3" :aria-label="t('contact.topicGroupLabel')">
              <label
                v-for="item in intents"
                :key="item.id"
                data-cursor="action"
                :class="[
                  'p-4 rounded-xl border text-start transition-all cursor-pointer active:scale-[0.985] flex items-start gap-3.5 focus-within:ring-2 focus-within:ring-accent focus-within:ring-offset-2',
                  contactDraftState.selectedIntentId === item.id
                    ? 'bg-ink text-paper border-ink shadow-sm'
                    : 'bg-surface text-ink border-line hover:border-line-strong hover:bg-surface-2/60'
                ]"
              >
                <input
                  v-model="contactDraftState.selectedIntentId"
                  type="radio"
                  name="contact-topic"
                  :value="item.id"
                  class="sr-only"
                />
                <span
                  :class="[
                    'w-9 h-9 rounded-lg inline-flex items-center justify-center shrink-0 border',
                    contactDraftState.selectedIntentId === item.id
                      ? 'bg-paper/10 border-paper/20 text-paper'
                      : 'bg-surface-2 border-line text-accent'
                  ]"
                  aria-hidden="true"
                >
                  <component :is="item.icon" class="w-4 h-4" :stroke-width="2" />
                </span>
                <span class="min-w-0 block">
                  <span class="flex items-center gap-2">
                    <span class="font-mono text-[10px] opacity-60">{{ item.num }}</span>
                    <span class="text-[15px] font-bold leading-tight">{{ item.label }}</span>
                  </span>
                  <span :class="['block text-[12px] mt-1 leading-snug', contactDraftState.selectedIntentId === item.id ? 'text-paper/75' : 'text-muted']">
                    {{ item.sub }}
                  </span>
                </span>
              </label>
            </div>
          </fieldset>

          <div>
            <span class="block font-mono text-[11px] font-bold uppercase tracking-widest text-muted mb-3">{{ t('contact.stepTimeline') }}</span>
            <div class="grid grid-cols-2 sm:flex sm:flex-wrap gap-2" role="group" :aria-label="t('contact.timelineGroupLabel')">
              <button
                v-for="slot in timelines"
                :key="slot.id"
                type="button"
                :aria-pressed="contactDraftState.selectedTimeline === slot.id"
                data-cursor="action"
                :class="[
                  'min-h-[46px] sm:min-h-[42px] px-3.5 py-2.5 sm:py-2 rounded-xl sm:rounded-lg text-[13.5px] sm:text-[13px] font-semibold border transition-all cursor-pointer active:scale-[0.97]',
                  contactDraftState.selectedTimeline === slot.id
                    ? 'bg-accent text-paper border-accent'
                    : 'bg-surface text-ink border-line hover:border-line-strong'
                ]"
                @click="toggleTimeline(slot.id)"
              >
                {{ slot.label }}
              </button>
            </div>
          </div>

          <div class="space-y-4">
            <span class="block font-mono text-[11px] font-bold uppercase tracking-widest text-muted">{{ t('contact.stepContext') }}</span>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label class="block">
                <span class="block font-mono text-[10px] uppercase tracking-wider text-muted mb-1.5">{{ t('contact.yourName') }}</span>
                <input
                  v-model="contactDraftState.senderName"
                  type="text"
                  autocomplete="name"
                  :placeholder="t('contact.namePlaceholder')"
                  class="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border border-line bg-surface text-[16px] md:text-[14px] font-medium text-ink placeholder:text-muted/60 focus:outline-none focus:border-ink transition-colors"
                  @focus="onInputFocus"
                  @blur="onInputBlur"
                />
              </label>

              <label class="block">
                <span class="block font-mono text-[10px] uppercase tracking-wider text-muted mb-1.5">{{ t('contact.companyTeam') }}</span>
                <input
                  v-model="contactDraftState.senderOrg"
                  type="text"
                  autocomplete="organization"
                  :placeholder="t('contact.companyPlaceholder')"
                  class="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border border-line bg-surface text-[16px] md:text-[14px] font-medium text-ink placeholder:text-muted/60 focus:outline-none focus:border-ink transition-colors"
                  @focus="onInputFocus"
                  @blur="onInputBlur"
                />
              </label>
            </div>

            <label class="block">
              <span class="block font-mono text-[10px] uppercase tracking-wider text-muted mb-1.5">{{ t('contact.oneLineNote') }}</span>
              <textarea
                v-model="contactDraftState.note"
                rows="3"
                :placeholder="activeIntent.placeholder"
                class="w-full px-3.5 py-3 rounded-xl border border-line bg-surface text-[16px] md:text-[14px] font-medium text-ink placeholder:text-muted/60 focus:outline-none focus:border-ink transition-colors resize-none"
                @focus="onInputFocus"
                @blur="onInputBlur"
              />
            </label>
          </div>
        </div>

        <aside class="min-w-0 rounded-2xl border border-ink bg-ink text-paper p-5 sm:p-6 md:p-7 space-y-5 lg:sticky lg:top-24">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-paper/15 pb-4">
            <div class="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-paper/75">
              <FileText class="w-3.5 h-3.5" :stroke-width="2" />
              <span>{{ t('contact.previewTitle') }}</span>
            </div>
            <span v-if="cairoTime" class="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded border border-paper/20 text-paper/85 tabular-nums">
              {{ t('contact.localTimePrefix') }} · <bdi dir="ltr">{{ cairoTime }}</bdi>
            </span>
          </div>

          <div class="space-y-3 font-mono text-[12px] min-w-0">
            <div class="flex items-baseline gap-2 min-w-0">
              <span class="text-paper/50 shrink-0">{{ t('contact.toLabel') }}</span>
              <span class="text-paper font-semibold preview-wrap"><bdi dir="ltr">{{ EMAIL }}</bdi></span>
            </div>
            <div class="flex items-baseline gap-2 min-w-0">
              <span class="text-paper/50 shrink-0">{{ t('contact.subjLabel') }}</span>
              <span class="text-paper font-semibold preview-wrap">{{ composedSubject }}</span>
            </div>
          </div>

          <pre class="p-4 rounded-xl bg-paper/[0.06] border border-paper/10 font-mono text-[12px] leading-relaxed text-paper/90 whitespace-pre-wrap preview-wrap m-0">{{ composedBody }}</pre>

          <div class="flex flex-col sm:flex-row gap-3 pt-1">
            <a
              :href="mailtoHref"
              data-cursor="action"
              data-primary-action="true"
              class="flex-1 min-h-[50px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-paper text-ink font-bold text-[15px] sm:text-[14px] hover:bg-paper/90 active:scale-[0.98] transition-all"
            >
              <Send class="w-4 h-4 rtl-flip" :stroke-width="2" />
              <span>{{ t('contact.openMailApp') }}</span>
            </a>

            <button
              type="button"
              data-cursor="action"
              @click="copyBrief"
              class="min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-paper/25 text-paper font-semibold text-[14px] sm:text-[13px] hover:bg-paper/10 active:scale-[0.98] transition-all cursor-pointer"
            >
              <Check v-if="copiedBrief" class="w-4 h-4" :stroke-width="2.2" />
              <Copy v-else class="w-4 h-4" :stroke-width="2" />
              <span>{{ copiedBrief ? t('contact.briefCopied') : t('contact.copyBrief') }}</span>
            </button>
          </div>
        </aside>
      </section>

      <section class="pt-4">
        <div class="flex items-center justify-between border-b border-line pb-3 mb-2">
          <span class="font-mono text-[11px] font-bold uppercase tracking-widest text-muted">{{ t('contact.directChannels') }}</span>
          <span class="font-mono text-[11px] text-muted">{{ t('contact.linksCount') }}</span>
        </div>

        <div class="divide-y divide-line border-b border-line">
          <a
            v-for="channel in directChannels"
            :key="channel.num"
            :href="channel.href"
            :target="channel.external ? '_blank' : undefined"
            :rel="channel.external ? 'noopener noreferrer' : undefined"
            :download="channel.download || undefined"
            data-cursor="action"
            class="group py-5 md:py-6 flex flex-wrap items-center justify-between gap-4 transition-colors hover:bg-surface/80 px-2 -mx-2 rounded-xl"
          >
            <div class="flex items-start sm:items-baseline gap-3.5 md:gap-6 min-w-0">
              <span class="font-mono text-xs font-bold text-muted group-hover:text-accent transition-colors pt-1 sm:pt-0">{{ channel.num }}</span>
              <div class="min-w-0">
                <span class="block text-[20px] sm:text-[clamp(22px,3vw,34px)] font-extrabold tracking-[-0.03em] text-ink transition-transform leading-tight">
                  {{ channel.name }}
                </span>
                <span class="block sm:hidden font-mono text-[11px] text-muted mt-0.5 truncate"><bdi dir="ltr">{{ channel.handle }}</bdi></span>
              </div>
            </div>

            <div class="flex items-center gap-4 md:gap-8 ms-auto shrink-0">
              <div class="text-end hidden sm:block">
                <span class="block font-mono text-xs font-bold text-ink"><bdi dir="ltr">{{ channel.handle }}</bdi></span>
                <span class="block text-xs text-muted">{{ channel.meta }}</span>
              </div>
              <span class="w-11 h-11 sm:w-10 sm:h-10 rounded-xl border border-line bg-surface group-hover:bg-ink group-hover:text-paper group-hover:border-ink inline-flex items-center justify-center transition-all">
                <Download v-if="channel.download" class="w-4 h-4" :stroke-width="2" />
                <ArrowUpRight v-else class="w-4 h-4 rtl-flip" :stroke-width="2" />
              </span>
            </div>
          </a>
        </div>
      </section>
    </div>

    <p v-if="copiedEmail || copiedBrief" role="status" aria-live="polite" class="sr-only">
      {{ copiedEmail ? t('contact.statusCopiedEmail') : t('contact.statusCopiedBrief') }}
    </p>
    <p v-if="copyFailed" role="status" aria-live="polite" class="page-shell pb-6 m-0 text-sm text-accent">
      {{ t('contact.copyFailedHint') }}
    </p>
  </main>
</template>

<style scoped>
.preview-wrap {
  min-width: 0;
  overflow-wrap: anywhere;
  word-break: break-word;
}
</style>
