<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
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
  Clock,
  MapPin,
  Globe,
  FileText,
} from "lucide-vue-next";
import BaseButton from "@/components/ui/BaseButton.vue";

const EMAIL = "marwanelgammal0@gmail.com";

// Live Cairo Studio Clock (EET / Africa/Cairo)
const cairoTime = ref("");
let clockTimer = null;

function updateClock() {
  try {
    cairoTime.value = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Cairo",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    cairoTime.value = new Date().toTimeString().slice(0, 8);
  }
}

// Interactive Quick-Brief Composer state
const intents = [
  {
    id: "role",
    num: "01",
    label: "Full-Time Role",
    sub: "Product Designer / Design Engineer",
    icon: Briefcase,
    subjectPrefix: "Role Opportunity",
    placeholder: "e.g. Product Designer role on our SaaS platform team (remote / hybrid)...",
  },
  {
    id: "project",
    num: "02",
    label: "Product / Web Build",
    sub: "End-to-end UI/UX + Vue 3",
    icon: Layers,
    subjectPrefix: "Project Inquiry",
    placeholder: "e.g. Redesigning our B2B dashboard or launching a new marketing site...",
  },
  {
    id: "audit",
    num: "03",
    label: "UX / UI Audit",
    sub: "Product teardown & clarity sprint",
    icon: SearchCheck,
    subjectPrefix: "UX Audit Request",
    placeholder: "e.g. Need a sharp audit of our onboarding flow and design system...",
  },
  {
    id: "hello",
    num: "04",
    label: "Quick Conversation",
    sub: "Collaboration or intro call",
    icon: MessageSquare,
    subjectPrefix: "Hello Marwan",
    placeholder: "e.g. Would love to connect and discuss design systems or upcoming work...",
  },
];

const timelines = ["Immediate", "This Month", "Next Quarter", "Flexible"];

const selectedIntentId = ref("role");
const selectedTimeline = ref("Immediate");
const senderName = ref("");
const senderOrg = ref("");
const note = ref("");

const activeIntent = computed(
  () => intents.find((item) => item.id === selectedIntentId.value) || intents[0]
);

const composedSubject = computed(() => {
  const orgPart = senderOrg.value.trim() ? ` — ${senderOrg.value.trim()}` : "";
  return `[${activeIntent.value.subjectPrefix}]${orgPart}`;
});

const composedBody = computed(() => {
  const from = senderName.value.trim() || "A hiring manager / partner";
  const org = senderOrg.value.trim() ? ` from ${senderOrg.value.trim()}` : "";
  const message =
    note.value.trim() ||
    `I'd like to discuss a ${activeIntent.value.label.toLowerCase()} opportunity.`;

  return [
    `Hi Marwan,`,
    ``,
    `${message}`,
    ``,
    `— Topic: ${activeIntent.value.label}`,
    `— Timeline: ${selectedTimeline.value}`,
    `— Sender: ${from}${org}`,
  ].join("\n");
});

const mailtoHref = computed(() => {
  const subject = encodeURIComponent(composedSubject.value);
  const body = encodeURIComponent(composedBody.value);
  return `mailto:${EMAIL}?subject=${subject}&body=${body}`;
});

// Copy states + Keyboard shortcut [C] to copy email
const copiedEmail = ref(false);
const copiedBrief = ref(false);
const copyFailed = ref(false);

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(EMAIL);
    copyFailed.value = false;
    copiedEmail.value = true;
    setTimeout(() => {
      copiedEmail.value = false;
    }, 2400);
  } catch {
    copyFailed.value = true;
  }
}

async function copyBrief() {
  try {
    await navigator.clipboard.writeText(`Subject: ${composedSubject.value}\n\n${composedBody.value}`);
    copyFailed.value = false;
    copiedBrief.value = true;
    setTimeout(() => {
      copiedBrief.value = false;
    }, 2400);
  } catch {
    copyFailed.value = true;
  }
}

function onKeyDown(e) {
  const tag = e.target?.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === "c" || e.key === "C") {
    copyEmail();
  }
}

const directChannels = [
  {
    num: "01",
    name: "LinkedIn",
    handle: "/in/marwan-ashraf-ibrahim",
    meta: "Professional profile & messages",
    href: "https://www.linkedin.com/in/marwan-ashraf-ibrahim/",
    external: true,
  },
  {
    num: "02",
    name: "GitHub",
    handle: "@marwann022",
    meta: "Vue 3, UI architecture & code",
    href: "https://github.com/marwann022",
    external: true,
  },
  {
    num: "03",
    name: "Resume / CV",
    handle: "PDF · Updated 2026",
    meta: "Direct download for recruiters",
    href: "/Marwan_Elgammal_CV.pdf",
    download: "Marwan_Elgammal_CV.pdf",
    external: false,
  },
];

onMounted(() => {
  updateClock();
  clockTimer = setInterval(updateClock, 1000);
  window.addEventListener("keydown", onKeyDown);
});

onUnmounted(() => {
  if (clockTimer) clearInterval(clockTimer);
  window.removeEventListener("keydown", onKeyDown);
});
</script>

<template>
  <main class="min-h-[calc(100vh-76px)] bg-paper font-sans text-ink" id="contact">
    <!-- Top Architectural Studio Telemetry Strip -->
    <div class="border-b border-line bg-surface/70">
      <div class="page-shell py-3 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-wider text-muted">
        <div class="flex items-center gap-4">
          <span class="inline-flex items-center gap-1.5 text-ink font-semibold">
            <MapPin class="w-3.5 h-3.5 text-accent" :stroke-width="2" />
            Ismailia, Egypt
          </span>
          <span class="text-line-strong" aria-hidden="true">/</span>
          <span class="inline-flex items-center gap-1.5">
            <Clock class="w-3.5 h-3.5" :stroke-width="2" />
            Local {{ cairoTime || "EET" }} EET
          </span>
        </div>
        <div class="flex items-center gap-4">
          <span class="inline-flex items-center gap-1.5">
            <Globe class="w-3.5 h-3.5" :stroke-width="2" />
            Remote &amp; Relocation Open
          </span>
          <span class="hidden sm:inline text-line-strong" aria-hidden="true">/</span>
          <span class="hidden sm:inline text-ink font-semibold">Reply &lt; 24H</span>
        </div>
      </div>
    </div>

    <div class="page-shell py-12 md:py-16 space-y-14 md:space-y-18">
      <!-- Oversized Swiss Typographic Hero + 1-Click Email Bar -->
      <section class="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 items-end border-b border-line pb-10">
        <div>
          <p class="font-mono text-[11px] font-bold uppercase tracking-widest text-muted m-0">
            DISPATCH DESK · DIRECT CONTACT
          </p>
          <h1 class="mt-3 text-[clamp(40px,6vw,78px)] font-extrabold tracking-[-0.045em] leading-[0.98] text-ink m-0">
            Start a sharp conversation.
          </h1>
        </div>

        <div class="space-y-3">
          <p class="text-[15px] leading-relaxed text-muted m-0">
            Skip the generic contact form. Pick what you need below to compose a clean brief in seconds, or copy my email directly.
          </p>

          <!-- Interactive Email Copy Strip -->
          <div class="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              data-cursor="action"
              @click="copyEmail"
              class="group flex-1 min-w-[240px] min-h-[52px] px-4 py-3 rounded-xl border border-line bg-surface hover:border-ink transition-all flex items-center justify-between gap-3 cursor-pointer active:scale-[0.98]"
              aria-label="Copy email address marwanelgammal0@gmail.com"
            >
              <span class="font-mono text-[13px] sm:text-[14px] font-bold text-ink truncate">
                {{ EMAIL }}
              </span>
              <span class="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider shrink-0" :class="copiedEmail ? 'text-accent' : 'text-muted group-hover:text-ink'">
                <Check v-if="copiedEmail" class="w-3.5 h-3.5" :stroke-width="2.5" />
                <Copy v-else class="w-3.5 h-3.5" :stroke-width="2" />
                <span>{{ copiedEmail ? "Copied" : "Copy" }}</span>
                <kbd v-if="!copiedEmail" class="hidden lg:inline-block ml-1 px-1.5 py-0.5 text-[10px] rounded border border-line bg-surface-2 text-muted">C</kbd>
              </span>
            </button>
          </div>
        </div>
      </section>

      <!-- Interactive Quick-Brief Composer + Live Dispatch Preview -->
      <section class="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 items-start">
        <!-- Left: Interactive Controls -->
        <div class="space-y-8">
          <!-- Step 01: Intent Selector -->
          <div>
            <div class="flex items-center justify-between mb-3">
              <span class="font-mono text-[11px] font-bold uppercase tracking-widest text-muted">01 / Select Topic</span>
              <span class="font-mono text-[11px] text-accent font-semibold">{{ activeIntent.label }}</span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Inquiry topic">
              <button
                v-for="item in intents"
                :key="item.id"
                type="button"
                role="radio"
                :aria-checked="selectedIntentId === item.id"
                data-cursor="action"
                :class="[
                  'p-4 rounded-xl border text-left transition-all cursor-pointer active:scale-[0.985] flex items-start gap-3.5',
                  selectedIntentId === item.id
                    ? 'bg-ink text-paper border-ink shadow-sm'
                    : 'bg-surface text-ink border-line hover:border-line-strong hover:bg-surface-2/60'
                ]"
                @click="selectedIntentId = item.id"
              >
                <span
                  :class="[
                    'w-9 h-9 rounded-lg inline-flex items-center justify-center shrink-0 border',
                    selectedIntentId === item.id
                      ? 'bg-paper/10 border-paper/20 text-paper'
                      : 'bg-surface-2 border-line text-accent'
                  ]"
                >
                  <component :is="item.icon" class="w-4 h-4" :stroke-width="2" />
                </span>
                <div class="min-w-0">
                  <div class="flex items-center gap-2">
                    <span class="font-mono text-[10px] opacity-60">{{ item.num }}</span>
                    <span class="text-[15px] font-bold leading-tight">{{ item.label }}</span>
                  </div>
                  <p :class="['text-[12px] mt-1 m-0 leading-snug', selectedIntentId === item.id ? 'text-paper/75' : 'text-muted']">
                    {{ item.sub }}
                  </p>
                </div>
              </button>
            </div>
          </div>

          <!-- Step 02: Timeline -->
          <div>
            <span class="block font-mono text-[11px] font-bold uppercase tracking-widest text-muted mb-3">02 / Timeline</span>
            <div class="grid grid-cols-2 sm:flex sm:flex-wrap gap-2" role="radiogroup" aria-label="Expected timeline">
              <button
                v-for="slot in timelines"
                :key="slot"
                type="button"
                role="radio"
                :aria-checked="selectedTimeline === slot"
                data-cursor="action"
                :class="[
                  'min-h-[46px] sm:min-h-0 px-3.5 py-2.5 sm:py-2 rounded-xl sm:rounded-lg text-[13.5px] sm:text-[13px] font-semibold border transition-all cursor-pointer active:scale-[0.97]',
                  selectedTimeline === slot
                    ? 'bg-accent text-paper border-accent'
                    : 'bg-surface text-ink border-line hover:border-line-strong'
                ]"
                @click="selectedTimeline = slot"
              >
                {{ slot }}
              </button>
            </div>
          </div>

          <!-- Step 03: Optional Context Inputs -->
          <div class="space-y-4">
            <span class="block font-mono text-[11px] font-bold uppercase tracking-widest text-muted">03 / Quick Context (Optional)</span>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label class="block">
                <span class="block font-mono text-[10px] uppercase tracking-wider text-muted mb-1.5">Your Name</span>
                <input
                  v-model="senderName"
                  type="text"
                  placeholder="Alex Morgan"
                  class="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border border-line bg-surface text-[16px] md:text-[14px] font-medium text-ink placeholder:text-muted/60 focus:outline-none focus:border-ink transition-colors"
                />
              </label>

              <label class="block">
                <span class="block font-mono text-[10px] uppercase tracking-wider text-muted mb-1.5">Company / Team</span>
                <input
                  v-model="senderOrg"
                  type="text"
                  placeholder="Acme Studio"
                  class="w-full min-h-[48px] px-3.5 py-2.5 rounded-xl border border-line bg-surface text-[16px] md:text-[14px] font-medium text-ink placeholder:text-muted/60 focus:outline-none focus:border-ink transition-colors"
                />
              </label>
            </div>

            <label class="block">
              <span class="block font-mono text-[10px] uppercase tracking-wider text-muted mb-1.5">One-Line Note</span>
              <textarea
                v-model="note"
                rows="3"
                :placeholder="activeIntent.placeholder"
                class="w-full px-3.5 py-3 rounded-xl border border-line bg-surface text-[16px] md:text-[14px] font-medium text-ink placeholder:text-muted/60 focus:outline-none focus:border-ink transition-colors resize-none"
              />
            </label>
          </div>
        </div>

        <!-- Right: Live Composed Dispatch Card -->
        <aside class="rounded-2xl border border-ink bg-ink text-paper p-6 md:p-7 space-y-5 lg:sticky lg:top-24">
          <div class="flex items-center justify-between border-b border-paper/15 pb-4">
            <div class="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-paper/70">
              <FileText class="w-3.5 h-3.5" :stroke-width="2" />
              <span>Live Dispatch Preview</span>
            </div>
            <span class="font-mono text-[10px] uppercase px-2 py-0.5 rounded border border-paper/20 text-paper/80">
              Ready
            </span>
          </div>

          <div class="space-y-3 font-mono text-[12px]">
            <div class="flex items-baseline gap-2">
              <span class="text-paper/50 shrink-0">TO:</span>
              <span class="text-paper font-semibold truncate">{{ EMAIL }}</span>
            </div>
            <div class="flex items-baseline gap-2">
              <span class="text-paper/50 shrink-0">SUBJ:</span>
              <span class="text-paper font-semibold">{{ composedSubject }}</span>
            </div>
          </div>

          <pre class="p-4 rounded-xl bg-paper/[0.06] border border-paper/10 font-mono text-[12px] leading-relaxed text-paper/90 whitespace-pre-wrap break-words m-0">{{ composedBody }}</pre>

          <div class="flex flex-col sm:flex-row gap-3 pt-1">
            <a
              :href="mailtoHref"
              data-cursor="action"
              class="flex-1 min-h-[50px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-paper text-ink font-bold text-[15px] sm:text-[14px] hover:bg-paper/90 active:scale-[0.98] transition-all"
            >
              <Send class="w-4 h-4" :stroke-width="2" />
              <span>Open in Mail App</span>
            </a>

            <button
              type="button"
              data-cursor="action"
              @click="copyBrief"
              class="min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-paper/25 text-paper font-semibold text-[14px] sm:text-[13px] hover:bg-paper/10 active:scale-[0.98] transition-all cursor-pointer"
            >
              <Check v-if="copiedBrief" class="w-4 h-4" :stroke-width="2.2" />
              <Copy v-else class="w-4 h-4" :stroke-width="2" />
              <span>{{ copiedBrief ? "Brief Copied" : "Copy Brief" }}</span>
            </button>
          </div>
        </aside>
      </section>

      <!-- Oversized Swiss Direct Channels Index -->
      <section class="pt-4">
        <div class="flex items-center justify-between border-b border-line pb-3 mb-2">
          <span class="font-mono text-[11px] font-bold uppercase tracking-widest text-muted">DIRECT CHANNELS</span>
          <span class="font-mono text-[11px] text-muted">03 LINKS</span>
        </div>

        <div class="divide-y divide-line border-b border-line">
          <a
            v-for="channel in directChannels"
            :key="channel.name"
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
                <span class="block text-[22px] sm:text-[clamp(22px,3vw,34px)] font-extrabold tracking-[-0.03em] text-ink group-hover:translate-x-1 transition-transform leading-tight">
                  {{ channel.name }}
                </span>
                <span class="block sm:hidden font-mono text-[11px] text-muted mt-0.5 truncate">{{ channel.handle }}</span>
              </div>
            </div>

            <div class="flex items-center gap-4 md:gap-8 ml-auto shrink-0">
              <div class="text-right hidden sm:block">
                <span class="block font-mono text-xs font-bold text-ink">{{ channel.handle }}</span>
                <span class="block text-xs text-muted">{{ channel.meta }}</span>
              </div>
              <span class="w-11 h-11 sm:w-10 sm:h-10 rounded-xl border border-line bg-surface group-hover:bg-ink group-hover:text-paper group-hover:border-ink inline-flex items-center justify-center transition-all">
                <Download v-if="channel.download" class="w-4 h-4" :stroke-width="2" />
                <ArrowUpRight v-else class="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" :stroke-width="2" />
              </span>
            </div>
          </a>
        </div>
      </section>
    </div>

    <p v-if="copiedEmail || copiedBrief" role="status" class="sr-only">
      {{ copiedEmail ? "Email address copied." : "Formatted brief copied." }}
    </p>
    <p v-if="copyFailed" role="status" class="page-shell pb-6 m-0 text-sm text-accent">
      Your browser couldn't access the clipboard. You can still use "Open in Mail App" or copy {{ EMAIL }} directly.
    </p>
  </main>
</template>
