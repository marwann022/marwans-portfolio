<script setup>
import HeroSection from "@/components/home/HeroSection.vue";
import ToolsMarquee from "@/components/home/ToolsMarquee.vue";
import ProjectScrollDeck from "@/components/ui/ProjectScrollDeck.vue";
import AboutPreview from "@/components/home/AboutPreview.vue";
import ProjectIdentities from "@/components/home/ProjectIdentities.vue";
import HomeContactSection from "@/components/home/HomeContactSection.vue";
</script>
<template>
  <main class="w-full font-sans text-ink bg-paper">
    <HeroSection />
    <ToolsMarquee />
    <ProjectScrollDeck />
    <AboutPreview />
    <ProjectIdentities />
    <HomeContactSection />
  </main>
</template>
