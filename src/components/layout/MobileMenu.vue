<script setup>
import { computed, ref, watch } from "vue";
import { RouterLink, useRoute } from "vue-router";
import { X, Download, ArrowUpRight, Mail } from "lucide-vue-next";
import BaseButton from "@/components/ui/BaseButton.vue";
import { useModalDialog } from "@/composables/useModalDialog.js";
import { stripLocalePrefix, useI18n } from "@/i18n/index.js";

const props = defineProps({ isOpen: { type: Boolean, default: false } });
const emit = defineEmits(["close"]);
const route = useRoute();
const { t, lPath } = useI18n();
const dialog = ref(null);

function handleNavClick() {
  emit("close");
}

useModalDialog(() => props.isOpen, dialog, handleNavClick);

// Only close menu on real logical route changes, not solely on EN <-> AR toggle
const logicalPath = computed(() => stripLocalePrefix(route.path));
watch(() => `${logicalPath.value}${route.hash}`, handleNavClick);

const isHomeActive = computed(() => logicalPath.value === "/" && route.hash !== "#about");
const isWorkActive = computed(
  () =>
    logicalPath.value === "/projects" ||
    logicalPath.value === "/work" ||
    logicalPath.value.startsWith("/projects/") ||
    logicalPath.value.startsWith("/archive/")
);
const isAboutActive = computed(() => logicalPath.value === "/" && route.hash === "#about");
const isContactActive = computed(() => logicalPath.value === "/contact");

const navItems = computed(() => [
  { to: lPath("/"), num: "01", label: t("nav.home"), active: isHomeActive.value },
  { to: lPath("/projects"), num: "02", label: t("nav.projects"), active: isWorkActive.value },
  { to: lPath("/#about"), num: "03", label: t("nav.experience"), active: isAboutActive.value },
  { to: lPath("/contact"), num: "04", label: t("nav.contact"), active: isContactActive.value },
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
      :aria-label="t('nav.navigation')"
    >
      <div class="flex items-center justify-between border-b border-line pb-4 mb-6">
        <div class="flex items-center gap-2.5">
          <span class="w-8 h-8 rounded-lg border border-line bg-surface inline-flex items-center justify-center overflow-hidden p-0.5 shrink-0">
            <img src="/assets/marwan-portrait-2026.webp" alt="" class="w-full h-full object-contain" width="32" height="32" />
          </span>
          <span class="font-bold text-sm tracking-tight">{{ t("nav.navigation") }}</span>
        </div>
        <button
          type="button"
          class="motion-press w-11 h-11 inline-flex items-center justify-center rounded-lg border border-line bg-surface text-ink cursor-pointer"
          :aria-label="t('nav.closeMenu')"
          @click="handleNavClick"
        >
          <X class="w-4 h-4" />
        </button>
      </div>

      <nav :aria-label="t('nav.navigation')" class="flex flex-col gap-1">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          :aria-current="item.active ? 'page' : undefined"
          :class="[
            'min-h-[56px] px-3 rounded-lg flex items-center justify-between text-2xl font-bold tracking-tight transition-colors active:scale-[0.99]',
            item.active
              ? 'bg-surface text-ink border border-line'
              : 'text-muted hover:text-ink hover:bg-surface-2'
          ]"
          @click="handleNavClick"
        >
          <span class="flex items-baseline gap-3">
            <span class="font-mono text-xs font-semibold text-muted" dir="ltr">{{ item.num }}</span>
            <span>{{ item.label }}</span>
          </span>
          <ArrowUpRight v-if="item.active" class="w-4 h-4 text-accent rtl-flip" />
        </RouterLink>

        <div class="pt-6">
          <BaseButton
            href="/Marwan_Elgammal_CV.pdf"
            download="Marwan_Elgammal_CV.pdf"
            variant="primary"
            size="lg"
            class="w-full justify-between"
            @click="handleNavClick"
          >
            <span>{{ t("nav.downloadResumeFull") }}</span>
            <Download class="w-4 h-4 shrink-0" />
          </BaseButton>
        </div>
      </nav>

      <div class="mt-auto pt-6 border-t border-line text-sm text-muted flex flex-col gap-3">
        <div class="flex items-center gap-4">
          <a
            href="https://www.linkedin.com/in/marwan-ashraf-ibrahim/"
            target="_blank"
            rel="noopener noreferrer"
            class="min-h-[44px] inline-flex items-center gap-1 hover:text-ink font-semibold text-ink transition-colors"
          >
            <span>LinkedIn</span>
            <ArrowUpRight class="w-3.5 h-3.5 rtl-flip" />
          </a>
          <a
            href="https://github.com/marwann022"
            target="_blank"
            rel="noopener noreferrer"
            class="min-h-[44px] inline-flex items-center gap-1 hover:text-ink font-semibold text-ink transition-colors"
          >
            <span>GitHub</span>
            <ArrowUpRight class="w-3.5 h-3.5 rtl-flip" />
          </a>
        </div>
        <a
          href="mailto:marwanelgammal0@gmail.com"
          class="min-h-[44px] hover:text-accent inline-flex items-center gap-2 text-ink font-semibold transition-colors"
        >
          <Mail class="w-4 h-4 text-muted shrink-0" />
          <bdi dir="ltr">marwanelgammal0@gmail.com</bdi>
        </a>
        <p class="font-mono text-xs text-muted m-0">{{ t("nav.locationLine") }}</p>
      </div>
    </div>
  </Teleport>
</template>
