<script setup>
import { ref } from "vue";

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
  <main
    class="contact-page min-h-[calc(100vh-76px)] bg-paper font-sans text-ink flex flex-col justify-between"
    id="contact"
  >
    <section class="page-shell py-14 md:py-20 flex-grow flex items-center">
      <div class="w-full grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr] gap-12 lg:gap-20 items-start">
        <!-- LEFT COLUMN -->
        <div class="space-y-8">
          <div class="flex items-center gap-2.5">
            <span class="w-2 h-2 rounded-full bg-[#2dc732]"></span>
            <p class="section-eyebrow !m-0">Open to product &amp; UI/UX roles</p>
          </div>

          <div>
            <h1 class="text-[clamp(44px,6vw,84px)] leading-[1.02] tracking-[-0.05em] font-extrabold text-ink m-0">
              Let’s talk<em class="font-serif font-normal text-[#7d2028]">.</em>
            </h1>
            <p class="text-[18px] md:text-[20px] leading-[1.6] max-w-[540px] text-ink/75 font-medium mt-5 m-0">
              Hiring for a product design role or need help designing and shipping a web app? Email is the fastest way to reach me.
            </p>
          </div>

          <div class="pt-2 space-y-5">
            <a
              href="mailto:marwanelgammal0@gmail.com"
              class="group inline-flex items-center gap-3 text-[clamp(18px,2.7vw,38px)] font-extrabold tracking-[-0.035em] text-ink border-b-2 border-ink/80 pb-1.5 transition-colors hover:text-[#7d2028] hover:border-[#7d2028] max-w-full break-all sm:break-normal"
              aria-label="Email Marwan Elgammal at marwanelgammal0@gmail.com"
            >
              <span>marwanelgammal0@gmail.com</span>
              <font-awesome-icon
                icon="fa-solid fa-arrow-up-right-from-square"
                class="text-[0.55em] shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
              />
            </a>

            <div class="pt-3 flex flex-wrap items-center gap-3">
              <button
                @click="copyEmail"
                type="button"
                class="pill-link cursor-pointer"
              >
                {{ copied ? 'Email copied' : 'Copy email address' }}
              </button>

              <a
                href="/Marwan-Ashraf-uiux%20design-CV.pdf"
                download="Marwan-Ashraf-uiux design-CV.pdf"
                class="pill-link-ghost"
              >
                Download CV
                <font-awesome-icon icon="fa-solid fa-arrow-up-right-from-square" class="text-[0.85em]" />
              </a>
            </div>
          </div>
        </div>

        <!-- RIGHT COLUMN -->
        <aside class="border-t lg:border-t-0 lg:border-l border-line pt-8 lg:pt-0 lg:pl-12 space-y-8">
          <div class="space-y-3">
            <p class="section-eyebrow !mb-2">Target roles</p>
            <ul class="space-y-2.5 text-[15px] font-semibold text-ink list-none p-0 m-0">
              <li>Product Designer (SaaS &amp; Web)</li>
              <li>UI/UX &amp; Design Systems</li>
              <li>Vue 3 Frontend (supporting skill)</li>
            </ul>
          </div>

          <div class="border-t border-line pt-6 space-y-1.5">
            <p class="section-eyebrow !mb-1">Location</p>
            <p class="text-[15px] font-bold text-ink m-0">Cairo, Egypt</p>
            <p class="text-[13px] text-ink/70 m-0">Available for remote &amp; relocation worldwide.</p>
          </div>

          <div class="border-t border-line pt-6 space-y-1.5">
            <p class="section-eyebrow !mb-1">Response time</p>
            <p class="text-[14px] text-ink/80 font-medium m-0">Usually within 24 hours on business days.</p>
          </div>

          <div class="border-t border-line pt-6 flex items-center gap-6 text-[13px] font-bold">
            <a
              href="https://www.linkedin.com/in/marwan-ashraf-ibrahim/"
              target="_blank"
              rel="noopener noreferrer"
              class="text-ink hover:text-[#7d2028] transition-colors inline-flex items-center gap-1.5"
            >
              <span>LinkedIn</span>
              <font-awesome-icon icon="fa-solid fa-arrow-up-right-from-square" class="text-[0.75em]" />
            </a>
            <a
              href="https://github.com/marwann022"
              target="_blank"
              rel="noopener noreferrer"
              class="text-ink hover:text-[#7d2028] transition-colors inline-flex items-center gap-1.5"
            >
              <span>GitHub</span>
              <font-awesome-icon icon="fa-solid fa-arrow-up-right-from-square" class="text-[0.75em]" />
            </a>
          </div>
        </aside>
      </div>
    </section>

    <p v-if="copied" role="status" class="sr-only">Email address copied.</p>
    <p v-if="copyFailed" role="status" class="page-shell py-3 m-0 text-sm text-[#7d2028]">
      Your browser couldn't copy the address. Select the email above to copy it manually.
    </p>
  </main>
</template>
