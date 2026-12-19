<script setup>
import { ref } from "vue";
import { Copy, Check, Download, MapPin, Clock, ArrowUpRight, Briefcase } from "lucide-vue-next";
import BaseButton from "@/components/ui/BaseButton.vue";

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
  <main class="contact-page min-h-[calc(100vh-76px)] bg-paper font-sans text-ink flex flex-col justify-between" id="contact">
    <section class="page-shell py-14 md:py-20 flex-grow flex items-center">
      <div class="w-full grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-10 lg:gap-16 items-start">
        <div class="space-y-8">
          <p class="section-kicker font-mono">DIRECT CONTACT</p>

          <div>
            <h1 class="text-[clamp(42px,5.6vw,74px)] leading-[1.03] tracking-[-0.045em] font-extrabold text-ink m-0">
              Let’s discuss your product or team.
            </h1>
            <p class="text-[17px] md:text-[18px] leading-[1.6] max-w-[520px] text-muted font-medium mt-5 m-0">
              Hiring for a Product Design / UI/UX role or need end-to-end interface architecture and Vue 3 implementation? Email is the fastest route.
            </p>
          </div>

          <div class="pt-1 space-y-5">
            <a
              href="mailto:marwanelgammal0@gmail.com"
              class="group inline-flex items-center gap-3 text-[clamp(18px,2.4vw,32px)] font-bold tracking-[-0.03em] text-ink border-b-2 border-ink pb-1.5 transition-colors hover:text-accent hover:border-accent max-w-full break-all sm:break-normal"
              aria-label="Email Marwan Elgammal at marwanelgammal0@gmail.com"
              data-cursor="action"
            >
              <span>marwanelgammal0@gmail.com</span>
              <ArrowUpRight class="w-6 h-6 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" :stroke-width="2" />
            </a>

            <div class="pt-2 flex flex-wrap items-center gap-3">
              <BaseButton variant="primary" size="lg" @click="copyEmail">
                <Check v-if="copied" class="w-4 h-4" :stroke-width="2.2" />
                <Copy v-else class="w-4 h-4" :stroke-width="2" />
                <span>{{ copied ? 'Email copied' : 'Copy email address' }}</span>
              </BaseButton>

              <BaseButton
                href="/Marwan-Ashraf-uiux%20design-CV.pdf"
                download="Marwan-Ashraf-uiux design-CV.pdf"
                variant="secondary"
                size="lg"
              >
                <Download class="w-4 h-4" :stroke-width="2" />
                <span>Download CV</span>
              </BaseButton>
            </div>
          </div>
        </div>

        <aside class="contact-spec-panel">
          <div class="contact-spec-row">
            <div class="contact-spec-icon"><Briefcase class="w-4 h-4" :stroke-width="1.8" /></div>
            <div>
              <span class="contact-spec-label font-mono">TARGET ROLES</span>
              <ul class="space-y-1.5 text-[14px] font-semibold text-ink list-none p-0 m-0 mt-1.5">
                <li>Product Designer (SaaS &amp; Enterprise Web)</li>
                <li>UI/UX &amp; Design Systems Designer</li>
                <li>Design Engineer (Vue 3 / Tailwind)</li>
              </ul>
            </div>
          </div>

          <div class="contact-spec-row">
            <div class="contact-spec-icon"><MapPin class="w-4 h-4" :stroke-width="1.8" /></div>
            <div>
              <span class="contact-spec-label font-mono">LOCATION</span>
              <p class="text-[15px] font-bold text-ink m-0 mt-1">Cairo, Egypt</p>
              <p class="text-[13px] text-muted m-0 mt-0.5">Open to remote roles &amp; relocation worldwide.</p>
            </div>
          </div>

          <div class="contact-spec-row">
            <div class="contact-spec-icon"><Clock class="w-4 h-4" :stroke-width="1.8" /></div>
            <div>
              <span class="contact-spec-label font-mono">RESPONSE TIME</span>
              <p class="text-[14px] font-semibold text-ink m-0 mt-1">Within 24 hours on business days</p>
            </div>
          </div>

          <div class="contact-spec-links">
            <a href="https://www.linkedin.com/in/marwan-ashraf-ibrahim/" target="_blank" rel="noopener noreferrer" data-cursor="action">
              <span>LinkedIn</span>
              <ArrowUpRight class="w-3.5 h-3.5" />
            </a>
            <a href="https://github.com/marwann022" target="_blank" rel="noopener noreferrer" data-cursor="action">
              <span>GitHub</span>
              <ArrowUpRight class="w-3.5 h-3.5" />
            </a>
          </div>
        </aside>
      </div>
    </section>

    <p v-if="copied" role="status" class="sr-only">Email address copied.</p>
    <p v-if="copyFailed" role="status" class="page-shell py-3 m-0 text-sm text-accent">
      Your browser couldn't copy the address. Select the email above to copy it manually.
    </p>
  </main>
</template>
