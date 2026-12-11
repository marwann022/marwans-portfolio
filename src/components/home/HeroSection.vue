<script setup>
import { RouterLink } from 'vue-router';
</script>

<template>
  <section class="hero shell">
    <div class="hero__meta">
      <p class="t-label">Marwan Elgammal</p>
      <p class="t-label">UX/UI designer and front-end developer</p>
      <p class="t-label">Ismailia, Egypt</p>
    </div>
    <h1 class="h1 hero__title">I design enterprise product interfaces and build them in Vue.</h1>
    <p class="t-lead hero__proof">GolderaPharm: about 50 screens for three field roles, handed to engineering. VActives: a live recruitment site I designed and built.</p>
    <p class="hero__action">
      <RouterLink to="/work" class="link link--accent">See the work <font-awesome-icon icon="fa-solid fa-arrow-right" aria-hidden="true" /></RouterLink>
    </p>
  </section>
</template>
