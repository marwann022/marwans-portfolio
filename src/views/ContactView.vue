<script setup>
import { ref } from 'vue';

const copied = ref(false);
const copyFailed = ref(false);

async function copyEmail() {
  try {
    await navigator.clipboard.writeText('marwanelgammal0@gmail.com');
  } catch {
    copyFailed.value = true;
    return;
  }
  copyFailed.value = false;
  copied.value = true;
  setTimeout(() => { copied.value = false; }, 1500);
}
</script>

<template>
  <main class="contact-page shell">
    <div class="contact-grid">
      <div>
        <h1 class="h1">Contact</h1>
        <p class="t-lead contact-lead">Have a product role or a project worth discussing? Email is the fastest route.</p>
        <p class="contact-email-row">
          <a class="contact-email" href="mailto:marwanelgammal0@gmail.com">marwanelgammal0@gmail.com</a>
        </p>
        <div class="contact-actions">
          <button type="button" class="copy-button" @click="copyEmail">{{ copied ? 'Copied' : 'Copy email' }}</button>
          <a class="link" href="/Marwan_Elgammal_CV.pdf" download="Marwan_Elgammal_CV.pdf">CV (PDF)</a>
          <a class="link" href="https://www.linkedin.com/in/marwan-ashraf-ibrahim/" target="_blank" rel="noopener">LinkedIn</a>
          <a class="link" href="https://github.com/marwann022" target="_blank" rel="noopener">GitHub</a>
        </div>
        <p v-if="copyFailed" role="status" class="t-label">Your browser could not copy the address. Select it above instead.</p>
        <p v-else-if="copied" role="status" class="t-label">Email address copied.</p>
      </div>
      <dl class="contact-facts">
        <div>
          <dt>Open to</dt>
          <dd>Product design and front-end roles, remote or Cairo.</dd>
        </div>
        <div>
          <dt>Based in</dt>
          <dd>Ismailia, Egypt. Open to relocation.</dd>
        </div>
        <div>
          <dt>Reply time</dt>
          <dd>Usually within 24 hours on business days.</dd>
        </div>
        <div>
          <dt>Portfolio</dt>
          <dd>Four case studies under Work, visual work under Archive.</dd>
        </div>
      </dl>
    </div>
  </main>
</template>

<style scoped>
.contact-lead { margin-top: var(--s-6); }
.contact-email-row { margin-top: var(--s-8); }
</style>
