<script setup>
import { RouterLink } from 'vue-router';
</script>

<template>
  <main class="not-found shell">
    <p class="t-label">404</p>
    <h1 class="h1">This page does not exist.</h1>
    <p class="t-body">The link may be broken, or the case study moved. Work and Archive are both one click away.</p>
    <p><RouterLink to="/work" class="link link--accent">See the work</RouterLink></p>
  </main>
</template>
