<script setup>
import { Mail, ArrowUpRight, Download } from "lucide-vue-next";
</script>

<template>
  <footer class="site-footer">
    <div class="page-shell">
      <div class="footer-top">
        <div>
          <p class="footer-name">Marwan Ashraf Elgammal</p>
          <p class="footer-role">Product &amp; UI/UX Designer · Frontend Engineer</p>
        </div>

        <nav class="footer-links" aria-label="Footer Navigation">
          <a href="mailto:marwanelgammal0@gmail.com" data-cursor="action">
            <Mail class="w-3.5 h-3.5" :stroke-width="1.8" />
            <span>marwanelgammal0@gmail.com</span>
          </a>
          <a href="https://www.linkedin.com/in/marwan-ashraf-ibrahim/" target="_blank" rel="noopener noreferrer" data-cursor="action">
            <span>LinkedIn</span>
            <ArrowUpRight class="w-3.5 h-3.5" :stroke-width="1.8" />
          </a>
          <a href="https://github.com/marwann022" target="_blank" rel="noopener noreferrer" data-cursor="action">
            <span>GitHub</span>
            <ArrowUpRight class="w-3.5 h-3.5" :stroke-width="1.8" />
          </a>
          <a href="/Marwan-Ashraf-uiux%20design-CV.pdf" download="Marwan-Ashraf-uiux design-CV.pdf" data-cursor="action">
            <Download class="w-3.5 h-3.5" :stroke-width="1.8" />
            <span>Resume PDF</span>
          </a>
        </nav>
      </div>

      <div class="footer-bottom font-mono">
        <span>© 2026 MARWAN ELGAMMAL</span>
        <span>CAIRO, EGYPT · VUE 3 / VITE</span>
      </div>
    </div>
  </footer>
</template>
