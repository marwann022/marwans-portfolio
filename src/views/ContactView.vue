<script setup>
import { ref } from "vue";
import { Copy, Check, Download, MapPin, Clock, ArrowUpRight, Briefcase } from "lucide-vue-next";

const copied = ref(false);
const copyFailed = ref(false);

async function copyEmail() {
  try {
    await navigator.clipboard.writeText("marwanelgammal0@gmail.com");
  } catch {
    copyFailed.value = true;
    return;
  }
  copyFailed.value = false;
  copied.value = true;
  setTimeout(() => {
    copied.value = false;
  }, 2500);
}
</script>

<template>
  <main class="contact-page min-h-[calc(100vh-84px)] bg-paper font-sans text-ink flex flex-col justify-between" id="contact">
    <section class="page-shell py-14 md:py-20 flex-grow flex items-center">
      <div class="w-full grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 lg:gap-12 items-start">
        <!-- LEFT COLUMN -->
        <div class="space-y-8">
          <div class="hero-status">
            <span class="status-dot"></span>
            <span>Open to Product &amp; UI/UX roles</span>
          </div>

          <div>
            <h1 class="text-[clamp(44px,6vw,80px)] leading-[1.02] tracking-[-0.05em] font-extrabold text-ink m-0">
              Let’s talk.
            </h1>
            <p class="text-[17px] md:text-[19px] leading-[1.6] max-w-[540px] text-[#969ba8] font-medium mt-4 m-0">
              Hiring for a product design role or need help designing and shipping a web app? Email is the fastest way to reach me.
            </p>
          </div>

          <div class="pt-1 space-y-5">
            <a
              href="mailto:marwanelgammal0@gmail.com"
              class="group inline-flex items-center gap-3 text-[clamp(18px,2.5vw,34px)] font-bold tracking-[-0.03em] text-ink border-b border-white/20 pb-2 transition-colors hover:text-[#5b8def] hover:border-[#5b8def] max-w-full break-all sm:break-normal"
              aria-label="Email Marwan Elgammal at marwanelgammal0@gmail.com"
            >
              <span>marwanelgammal0@gmail.com</span>
              <ArrowUpRight class="w-6 h-6 shrink-0 opacity-70 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" :stroke-width="2" />
            </a>

            <div class="pt-2 flex flex-wrap items-center gap-3">
              <button @click="copyEmail" type="button" class="pill-link cursor-pointer">
                <Check v-if="copied" class="w-4 h-4 text-emerald-600" :stroke-width="2.2" />
                <Copy v-else class="w-4 h-4" :stroke-width="2" />
                <span>{{ copied ? 'Email copied' : 'Copy email address' }}</span>
              </button>

              <a
                href="/Marwan-Ashraf-uiux%20design-CV.pdf"
                download="Marwan-Ashraf-uiux design-CV.pdf"
                class="pill-link-ghost"
              >
                <Download class="w-4 h-4" :stroke-width="2" />
                <span>Download CV</span>
              </a>
            </div>
          </div>
        </div>

        <!-- RIGHT BENTO COLUMN -->
        <aside class="space-y-4">
          <div class="bento-card">
            <div class="bento-icon"><Briefcase class="w-4 h-4" :stroke-width="1.8" /></div>
            <span class="bento-label">Target roles</span>
            <ul class="space-y-2 text-[14px] font-semibold text-ink/90 list-none p-0 m-0 mt-2">
              <li>Product Designer (SaaS &amp; Web)</li>
              <li>UI/UX &amp; Design Systems</li>
              <li>Vue 3 Frontend (supporting skill)</li>
            </ul>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="bento-card">
              <div class="bento-icon"><MapPin class="w-4 h-4" :stroke-width="1.8" /></div>
              <span class="bento-label">Location</span>
              <h3>Cairo, Egypt</h3>
              <p>Remote &amp; relocation</p>
            </div>
            <div class="bento-card">
              <div class="bento-icon"><Clock class="w-4 h-4" :stroke-width="1.8" /></div>
              <span class="bento-label">Response</span>
              <h3>Within 24h</h3>
              <p>On business days</p>
            </div>
          </div>

          <div class="bento-card flex items-center justify-between gap-4">
            <a
              href="https://www.linkedin.com/in/marwan-ashraf-ibrahim/"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink hover:text-[#5b8def] transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight class="w-3.5 h-3.5 opacity-70" />
            </a>
            <a
              href="https://github.com/marwann022"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink hover:text-[#5b8def] transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight class="w-3.5 h-3.5 opacity-70" />
            </a>
          </div>
        </aside>
      </div>
    </section>

    <p v-if="copied" role="status" class="sr-only">Email address copied.</p>
    <p v-if="copyFailed" role="status" class="page-shell py-3 m-0 text-sm text-[#ff8f7e]">
      Your browser couldn't copy the address. Select the email above to copy it manually.
    </p>
  </main>
</template>
