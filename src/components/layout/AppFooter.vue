<script setup>
import { Mail, ArrowUpRight, Download } from "lucide-vue-next";
</script>

<template>
  <footer class="px-5 md:px-[4vw] py-10 border-t border-white/[0.08] bg-[#090a0d] font-sans text-ink">
    <div class="max-w-[1328px] mx-auto w-full">
      <div class="flex max-md:flex-col justify-between items-start md:items-center gap-6 mb-7">
        <div>
          <p class="font-bold text-[15px] tracking-[-0.02em] m-0 text-ink">Marwan Ashraf Elgammal</p>
          <p class="text-[13px] text-[#969ba8] font-medium m-0 mt-1">
            Product &amp; UI/UX Designer · Cairo, Egypt
          </p>
        </div>

        <nav class="flex flex-wrap items-center gap-5 text-[13px] font-semibold" aria-label="Footer Navigation">
          <a
            href="mailto:marwanelgammal0@gmail.com"
            class="inline-flex items-center gap-1.5 text-[#c6cad4] hover:text-ink transition-colors"
          >
            <Mail class="w-3.5 h-3.5" :stroke-width="1.8" />
            <span>Email</span>
          </a>
          <a
            href="https://www.linkedin.com/in/marwan-ashraf-ibrahim/"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1 text-[#c6cad4] hover:text-ink transition-colors"
          >
            <span>LinkedIn</span>
            <ArrowUpRight class="w-3.5 h-3.5 opacity-70" :stroke-width="1.8" />
          </a>
          <a
            href="https://github.com/marwann022"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1 text-[#c6cad4] hover:text-ink transition-colors"
          >
            <span>GitHub</span>
            <ArrowUpRight class="w-3.5 h-3.5 opacity-70" :stroke-width="1.8" />
          </a>
          <a
            href="/Marwan-Ashraf-uiux%20design-CV.pdf"
            download="Marwan-Ashraf-uiux design-CV.pdf"
            class="inline-flex items-center gap-1.5 text-ink hover:text-[#5b8def] transition-colors"
          >
            <Download class="w-3.5 h-3.5" :stroke-width="1.8" />
            <span>CV</span>
          </a>
        </nav>
      </div>

      <div class="pt-5 border-t border-white/[0.06] flex max-md:flex-col justify-between items-start md:items-center gap-2 text-[11px] font-medium text-[#707582]">
        <span>© 2026 Marwan Ashraf Elgammal.</span>
        <span>Built with Vue 3, Vite &amp; Tailwind CSS</span>
      </div>
    </div>
  </footer>
</template>
