<script setup>
import { Mail, ArrowUpRight, Download } from "lucide-vue-next";
import { useI18n } from "@/i18n/index.js";

const { t } = useI18n();
</script>

<template>
  <footer class="site-footer">
    <div class="page-shell">
      <div class="footer-top">
        <div>
          <p class="footer-name">{{ t("fullName") }}</p>
          <p class="footer-role">{{ t("roleTitle") }}</p>
        </div>

        <nav class="footer-links" :aria-label="t('nav.footerNavLabel')">
          <a href="mailto:marwanelgammal0@gmail.com" class="min-h-[44px] inline-flex items-center" data-cursor="action">
            <Mail class="w-3.5 h-3.5 shrink-0" :stroke-width="1.8" />
            <bdi dir="ltr">marwanelgammal0@gmail.com</bdi>
          </a>
          <a href="https://www.linkedin.com/in/marwan-ashraf-ibrahim/" target="_blank" rel="noopener noreferrer" class="min-h-[44px] inline-flex items-center" data-cursor="action">
            <span>LinkedIn</span>
            <ArrowUpRight class="w-3.5 h-3.5 rtl-flip" :stroke-width="1.8" />
          </a>
          <a href="https://www.behance.net/marwanelgammal0" target="_blank" rel="noopener noreferrer" class="min-h-[44px] inline-flex items-center" data-cursor="action">
            <span>Behance</span>
            <ArrowUpRight class="w-3.5 h-3.5 rtl-flip" :stroke-width="1.8" />
          </a>
          <a href="https://github.com/marwann022" target="_blank" rel="noopener noreferrer" class="min-h-[44px] inline-flex items-center" data-cursor="action">
            <span>GitHub</span>
            <ArrowUpRight class="w-3.5 h-3.5 rtl-flip" :stroke-width="1.8" />
          </a>
          <a href="/Marwan_Elgammal_CV.pdf" download="Marwan_Elgammal_CV.pdf" class="min-h-[44px] inline-flex items-center" :aria-label="t('nav.downloadResumeFull')" data-cursor="action">
            <Download class="w-3.5 h-3.5 shrink-0" :stroke-width="1.8" />
            <span>{{ t("nav.resumePdf") }}</span>
          </a>
        </nav>
      </div>

      <div class="footer-bottom font-mono">
        <span>{{ t("nav.copyright") }}</span>
        <span>{{ t("nav.footerBottomMeta") }}</span>
      </div>
    </div>
  </footer>
</template>
