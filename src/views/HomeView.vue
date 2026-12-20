<script setup>
import HeroSection from "@/components/home/HeroSection.vue";
import AboutPreview from "@/components/home/AboutPreview.vue";
import ToolsMarquee from "@/components/home/ToolsMarquee.vue";
import ProjectIdentities from "@/components/home/ProjectIdentities.vue";
import ProjectScrollDeck from "@/components/ui/ProjectScrollDeck.vue";
</script>
<template>
  <main class="w-full font-sans text-ink bg-paper">
    <HeroSection />
    <AboutPreview />
    <ToolsMarquee />
    <ProjectIdentities />
    <ProjectScrollDeck />
  </main>
</template>
