<script setup>
import HeroSection from "@/components/home/HeroSection.vue";
import ProjectScrollDeck from "@/components/ui/ProjectScrollDeck.vue";
import AboutPreview from "@/components/home/AboutPreview.vue";
import ProjectIdentities from "@/components/home/ProjectIdentities.vue";
</script>
<template>
  <main class="w-full font-sans text-ink bg-paper">
    <HeroSection />
    <ProjectScrollDeck />
    <ProjectIdentities />
    <AboutPreview />
  </main>
</template>
