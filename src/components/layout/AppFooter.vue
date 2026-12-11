<template>
  <footer class="site-footer">
    <div class="shell">
      <div class="footer-grid">
        <div>
          <p class="footer-name">Marwan Elgammal</p>
          <p class="footer-line">UX/UI designer and front-end developer in Ismailia, Egypt. Open to product design and front-end roles, remote or Cairo.</p>
        </div>
        <nav class="footer-links" aria-label="Elsewhere">
          <a href="mailto:marwanelgammal0@gmail.com">marwanelgammal0@gmail.com</a>
          <a href="https://www.linkedin.com/in/marwan-ashraf-ibrahim/" target="_blank" rel="noopener">LinkedIn <font-awesome-icon icon="fa-solid fa-arrow-up-right-from-square" /></a>
          <a href="https://github.com/marwann022" target="_blank" rel="noopener">GitHub <font-awesome-icon icon="fa-solid fa-arrow-up-right-from-square" /></a>
        </nav>
        <nav class="footer-links" aria-label="Site">
          <RouterLink to="/work">Work</RouterLink>
          <RouterLink to="/archive">Archive</RouterLink>
          <RouterLink to="/contact">Contact</RouterLink>
          <a href="/Marwan_Elgammal_CV.pdf" download="Marwan_Elgammal_CV.pdf">CV (PDF)</a>
        </nav>
      </div>
      <div class="footer-legal">
        <span>© 2026 Marwan Elgammal</span>
        <span>Built with Vue 3 and Vite</span>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { RouterLink } from 'vue-router';
</script>
