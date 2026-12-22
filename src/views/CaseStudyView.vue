<script setup>
import { computed, ref } from 'vue';
import { useProjectNavigation } from '@/composables/useProjectNavigation.js';
import { getPresentation } from '@/data/projectPresentation.js';
import { getCaseStudyScreenIndex, setCaseStudyScreenIndex } from '@/composables/useViewState.js';
import { useI18n, getLocalizedProjectContent } from '@/i18n/index.js';
import CaseStudyHero from '@/components/case-study/CaseStudyHero.vue';
import ContentBlock from '@/components/case-study/ContentBlock.vue';
import NextCaseStudy from '@/components/case-study/NextCaseStudy.vue';
import ImageLightboxModal from '@/components/shared/ImageLightboxModal.vue';
import NotFoundView from '@/views/NotFoundView.vue';

const props = defineProps({ slug: { type: String, required: true } });
const { getProject } = useProjectNavigation();
const { locale } = useI18n();

const project = computed(() => getProject(props.slug));
const baseLook = computed(() => getPresentation(props.slug));
const localized = computed(() => getLocalizedProjectContent(project.value, baseLook.value, locale.value));

const localizedScreens = computed(() => localized.value?.screens || baseLook.value?.screens || []);

const selectedScreen = computed({
  get: () => {
    const max = Math.max(0, localizedScreens.value.length - 1);
    const saved = getCaseStudyScreenIndex(props.slug);
    return Math.min(Math.max(0, saved), max);
  },
  set: (index) => {
    const max = Math.max(0, localizedScreens.value.length - 1);
    const clamped = Math.min(Math.max(0, index), max);
    setCaseStudyScreenIndex(props.slug, clamped);
  },
});

const previewOpen = ref(false);
const activeImage = computed(() => localizedScreens.value[selectedScreen.value] || localizedScreens.value[0]);

function openPreview(index) {
  if (typeof index === 'number') {
    selectedScreen.value = index;
  }
  previewOpen.value = true;
}

function stepPrev() {
  if (selectedScreen.value > 0) {
    selectedScreen.value = selectedScreen.value - 1;
  }
}

function stepNext() {
  if (selectedScreen.value < localizedScreens.value.length - 1) {
    selectedScreen.value = selectedScreen.value + 1;
  }
}
</script>

<template>
  <main v-if="project" id="main-content" tabindex="-1" class="bg-paper text-ink min-h-screen" :class="`case-${project.id}`">
    <CaseStudyHero :project="project" :selected-screen="selectedScreen" @preview="openPreview" />
    <ContentBlock
      :project="project"
      :selected-screen="selectedScreen"
      @update:selected-screen="selectedScreen = $event"
      @preview="openPreview"
    />
    <NextCaseStudy :current-id="project.id" />
    <ImageLightboxModal
      :is-open="previewOpen"
      :src="activeImage?.image || ''"
      :alt="activeImage ? `${localized?.name || project.name} — ${activeImage.label}` : project.name"
      :caption="activeImage?.caption || ''"
      :counter-text="`${selectedScreen + 1} / ${localizedScreens.length}`"
      :has-prev="selectedScreen > 0"
      :has-next="selectedScreen < localizedScreens.length - 1"
      @prev="stepPrev"
      @next="stepNext"
      @close="previewOpen = false"
    />
  </main>
  <NotFoundView v-else />
</template>
