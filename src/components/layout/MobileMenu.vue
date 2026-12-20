<script setup>
import { computed, ref, watch } from "vue";
import { RouterLink, useRoute } from "vue-router";
import { X, Download, ArrowUpRight, Mail } from "lucide-vue-next";
import BaseButton from "@/components/ui/BaseButton.vue";
import { useModalDialog } from "@/composables/useModalDialog.js";

const props = defineProps({ isOpen: { type: Boolean, default: false } });
const emit = defineEmits(["close"]);
const route = useRoute();
const dialog = ref(null);

function handleNavClick() {
  emit("close");
}

useModalDialog(() => props.isOpen, dialog, handleNavClick);
watch(() => route.fullPath, handleNavClick);

const isHomeActive = computed(() => route.path === "/");
const isWorkActive = computed(
  () => route.path === "/projects" || route.path === "/work" || route.path.startsWith("/projects/")
);
const isContactActive = computed(() => route.path === "/contact");

const navItems = computed(() => [
  { to: "/", num: "01", label: "Home", active: isHomeActive.value },
  { to: "/projects", num: "02", label: "Projects", active: isWorkActive.value },
  { to: "/contact", num: "03", label: "Contact", active: isContactActive.value },
]);
</script>

<template>
  <Teleport to="body">
    <div
      v-if="isOpen"
      ref="dialog"
      tabindex="-1"
      id="mobile-navigation-menu"
      class="fixed inset-0 bg-paper z-50 p-6 flex flex-col overflow-y-auto font-sans text-ink"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation Menu"
    >
      <div class="flex items-center justify-between border-b border-line pb-4 mb-6">
        <div class="flex items-center gap-2.5">
          <span class="w-8 h-8 rounded-lg border border-line bg-surface inline-flex items-center justify-center overflow-hidden p-0.5 shrink-0">
            <img src="/assets/marwan-portrait-2026.webp" alt="" class="w-full h-full object-contain" width="32" height="32" />
          </span>
          <span class="font-bold text-sm tracking-tight">Navigation</span>
        </div>
        <button
          type="button"
          class="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-line bg-surface text-ink active:scale-95 transition-transform cursor-pointer"
          aria-label="Close navigation menu"
          @click="handleNavClick"
        >
          <X class="w-4 h-4" />
        </button>
      </div>

      <nav aria-label="Mobile navigation" class="flex flex-col gap-1">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          :class="[
            'min-h-[56px] px-3 rounded-lg flex items-center justify-between text-2xl font-bold tracking-tight transition-colors active:scale-[0.99]',
            item.active
              ? 'bg-surface text-ink border border-line'
              : 'text-muted hover:text-ink hover:bg-surface-2'
          ]"
          @click="handleNavClick"
        >
          <span class="flex items-baseline gap-3">
            <span class="font-mono text-xs font-semibold text-muted">{{ item.num }}</span>
            <span>{{ item.label }}</span>
          </span>
          <ArrowUpRight v-if="item.active" class="w-4 h-4 text-accent" />
        </RouterLink>

        <div class="pt-6">
          <BaseButton
            href="/Marwan-Ashraf-uiux%20design-CV.pdf"
            download="Marwan-Ashraf-uiux design-CV.pdf"
            variant="primary"
            size="lg"
            class="w-full justify-between"
            @click="handleNavClick"
          >
            <span>Download Resume / CV</span>
            <Download class="w-4 h-4" />
          </BaseButton>
        </div>
      </nav>

      <div class="mt-auto pt-6 border-t border-line text-sm text-muted flex flex-col gap-3">
        <div class="flex items-center gap-5">
          <a
            href="https://www.linkedin.com/in/marwan-ashraf-ibrahim/"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-ink font-semibold text-ink inline-flex items-center gap-1 transition-colors"
          >
            <span>LinkedIn</span>
            <ArrowUpRight class="w-3.5 h-3.5" />
          </a>
          <a
            href="https://github.com/marwann022"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-ink font-semibold text-ink inline-flex items-center gap-1 transition-colors"
          >
            <span>GitHub</span>
            <ArrowUpRight class="w-3.5 h-3.5" />
          </a>
        </div>
        <a
          href="mailto:marwanelgammal0@gmail.com"
          class="hover:text-accent inline-flex items-center gap-2 text-ink font-semibold transition-colors"
        >
          <Mail class="w-4 h-4 text-muted" />
          <span>marwanelgammal0@gmail.com</span>
        </a>
        <p class="font-mono text-xs text-muted m-0">Cairo, Egypt · Open to relocate</p>
      </div>
    </div>
  </Teleport>
</template>
