<script setup>
import { computed, nextTick, ref, watch } from 'vue';
import { RouterLink } from 'vue-router';
import { ArrowLeft, ArrowRight, Plus, ZoomIn } from 'lucide-vue-next';
import { archiveProjects, archiveKeys } from '@/data/gallery.js';
import { archivePresentation } from '@/data/projectPresentation.js';
import archivePreviews from '@/data/archivePreviews.json';
import ImageLightboxModal from '@/components/shared/ImageLightboxModal.vue';
import AnimatedNumber from '@/components/ui/AnimatedNumber.vue';
import NotFoundView from '@/views/NotFoundView.vue';
import { useSlidingIndicator } from '@/composables/useMotionPrimitives.js';
import { archiveViewState } from '@/composables/useViewState.js';
import { useI18n, getLocalizedArchiveContent } from '@/i18n/index.js';

const props = defineProps({ slug: { type: String, required: true } });
const { t, locale, lPath } = useI18n();

const project = computed(() =>
  Object.hasOwn(archiveProjects, props.slug) ? archiveProjects[props.slug] : null
);
const baseMeta = computed(() => (project.value ? archivePresentation[project.value.id] : null));
const localized = computed(() =>
  project.value && baseMeta.value
    ? getLocalizedArchiveContent(project.value, baseMeta.value, locale.value)
    : null
);

const meta = computed(() => {
  if (!baseMeta.value) return null;
  return {
    ...baseMeta.value,
    type: localized.value?.type || baseMeta.value.type,
  };
});

const hasStudioMockups = computed(() => Boolean(project.value?.studioMockups?.length));

const shortEnglishGroupTitles = {
  branding: 'Brand Identity',
  social: 'Social Media',
  print: 'Print & Merch',
  event: 'Events',
  campaigns: 'Campaigns',
};

const expanded = computed({
  get: () => Boolean(archiveViewState.expandedBySlug[props.slug]),
  set: (v) => {
    archiveViewState.expandedBySlug[props.slug] = v;
  },
});

const activeGroup = computed({
  get: () => {
    const saved = archiveViewState.groupBySlug[props.slug];
    if (saved) return saved;
    return hasStudioMockups.value ? 'mockups' : 'all';
  },
  set: (v) => {
    archiveViewState.groupBySlug[props.slug] = v;
  },
});

const selectedIndex = computed({
  get: () => archiveViewState.selectedIndexBySlug[props.slug] ?? 0,
  set: (v) => {
    archiveViewState.selectedIndexBySlug[props.slug] = v;
  },
});

const slideDirection = ref('slide-next');
const filterNavRef = ref(null);
const liveAnnouncement = ref('');

watch(
  () => props.slug,
  (slug) => {
    if (!archiveViewState.groupBySlug[slug]) {
      archiveViewState.groupBySlug[slug] = hasStudioMockups.value ? 'mockups' : 'all';
    }
  },
  { immediate: true }
);

const groups = computed(() => {
  if (!project.value) return [];
  const locGroupTitles = localized.value?.groupTitles || {};
  const baseGroups = (project.value.groups || [project.value]).map((group, index) => {
    const unique = new Map();
    [group.hero, ...(group.rows || []).flatMap((row) => row.items)]
      .filter(Boolean)
      .forEach((item) => unique.set(item.image, item));
    const id = group.id || 'collection';
    const rawTitle = group.title?.replace(/^\d+\s*\/\s*/, '') || t('archive.artworksLabel');
    const displayTitle = locGroupTitles[id] || shortEnglishGroupTitles[id] || rawTitle;
    return {
      id,
      title: displayTitle,
      fullTitle: locGroupTitles[id] || rawTitle,
      items: [...unique.values()],
      index,
    };
  });

  if (hasStudioMockups.value) {
    return [
      {
        id: 'mockups',
        title: t('archive.mockupsLabel'),
        fullTitle: t('archive.mockupsLabel'),
        items: project.value.studioMockups,
        isMockupGrid: true,
        index: -1,
      },
      ...baseGroups,
    ];
  }
  return baseGroups;
});

const tabOrder = computed(() => {
  const ids = groups.value.map((g) => g.id);
  return hasStudioMockups.value ? ids : ['all', ...ids];
});

const { indicatorStyle } = useSlidingIndicator(
  filterNavRef,
  () => `${locale.value}:${props.slug}:${activeGroup.value}`
);

const allImages = computed(() => groups.value.flatMap((group) => group.items));
const activeGroupObj = computed(
  () => groups.value.find((group) => group.id === activeGroup.value) || null
);
const filteredImages = computed(() =>
  activeGroup.value === 'all' ? allImages.value : activeGroupObj.value?.items || []
);
const isMockupView = computed(() => Boolean(activeGroupObj.value?.isMockupGrid));
const visibleImages = computed(() =>
  expanded.value ? filteredImages.value : filteredImages.value.slice(0, 9)
);

const lightboxOpen = ref(false);
const selectedImage = computed(() => filteredImages.value[selectedIndex.value]);

function showImage(index) {
  selectedIndex.value = index;
  lightboxOpen.value = true;
}

async function closeLightbox() {
  lightboxOpen.value = false;
  await nextTick();
  const btn = document.querySelector(`[data-archive-item-index="${selectedIndex.value}"]`);
  if (btn) btn.focus({ preventScroll: true });
}

function filterGroup(id) {
  if (id === activeGroup.value) return;
  const oldIdx = tabOrder.value.indexOf(activeGroup.value);
  const newIdx = tabOrder.value.indexOf(id);
  slideDirection.value = newIdx >= oldIdx ? 'slide-next' : 'slide-prev';
  activeGroup.value = id;
  expanded.value = false;
  selectedIndex.value = 0;

  const groupLabel =
    id === 'all'
      ? t('archive.allArtworkTab')
      : groups.value.find((g) => g.id === id)?.title || id;

  nextTick(() => {
    liveAnnouncement.value = t('archive.announcedArtworks', {
      visible: visibleImages.value.length,
      total: filteredImages.value.length,
      group: groupLabel,
    });
  });
}

const nextProject = computed(
  () => archiveProjects[archiveKeys[(archiveKeys.indexOf(props.slug) + 1) % archiveKeys.length]]
);

const summaryText = computed(() => localized.value?.summary || project.value?.summary || '');
const roleText = computed(() => localized.value?.role || project.value?.role || '');
const designDirectionText = computed(() => localized.value?.designDirection || project.value?.designDirection || '');
const responsibilitiesText = computed(() => localized.value?.responsibilities || project.value?.responsibilities || '');
const scopeText = computed(() => localized.value?.scope || project.value?.scope || '');
</script>

<template>
  <main v-if="project && meta" id="main-content" tabindex="-1" class="archive-page page-shell" :style="{ '--project-color': meta.color }">
    <div class="case-breadcrumb">
      <RouterLink :to="lPath('/projects#brand-visual')" class="inline-flex items-center gap-2 min-h-[44px] motion-press">
        <ArrowLeft class="w-4 h-4 rtl-flip" :stroke-width="2" />
        <span>{{ t('archive.backToBrand') }}</span>
      </RouterLink>
      <span class="font-mono">{{ project.year }}</span>
    </div>

    <header class="archive-heading">
      <p class="section-eyebrow font-mono">{{ meta.type }}</p>
      <h1>{{ localized?.name || project.name }}</h1>
      <p>{{ roleText }} <span aria-hidden="true">·</span> <bdi dir="ltr">{{ project.tools.join(' / ') }}</bdi></p>
    </header>

    <section class="mb-8 sm:mb-10" :aria-label="localized?.name || project.name">
      <div class="rounded-2xl overflow-hidden border border-line bg-surface shadow-sm">
        <div class="aspect-[16/9] sm:aspect-[21/10] w-full overflow-hidden bg-surface-2">
          <img
            :src="meta.cover"
            :alt="`${localized?.name || project.name} — ${meta.type}`"
            class="w-full h-full object-cover"
            loading="eager"
            decoding="async"
          />
        </div>
        <div class="px-5 py-4 sm:px-6 sm:py-5 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p class="text-[14px] sm:text-[15px] text-ink font-medium m-0 max-w-[680px]">
            {{ summaryText }}
          </p>
          <span class="font-mono text-[11px] uppercase tracking-wider text-muted shrink-0">
            <AnimatedNumber :value="filteredImages.length" /> {{ isMockupView ? t('archive.mockupsLabel') : t('archive.artworksLabel') }}
          </span>
        </div>
      </div>
    </section>

    <p class="sr-only" role="status" aria-live="polite">{{ liveAnnouncement }}</p>

    <nav
      v-if="groups.length > 1"
      ref="filterNavRef"
      class="archive-tabs-bar relative inline-flex flex-wrap items-center gap-1 p-1 mb-7 rounded-xl border border-line bg-surface"
      :aria-label="t('archive.filterNavLabel')"
    >
      <span
        class="sliding-indicator archive-tab-pill"
        :style="indicatorStyle"
        aria-hidden="true"
      ></span>
      <button
        v-if="!hasStudioMockups"
        type="button"
        data-tab-item
        class="archive-tab-btn motion-press"
        :aria-pressed="activeGroup === 'all'"
        @click="filterGroup('all')"
      >
        {{ t('archive.allArtworkTab') }}
      </button>
      <button
        v-for="group in groups"
        :key="group.id"
        type="button"
        data-tab-item
        class="archive-tab-btn motion-press"
        :aria-pressed="activeGroup === group.id"
        :aria-label="group.fullTitle"
        @click="filterGroup(group.id)"
      >
        {{ group.title }}
      </button>
    </nav>

    <Transition :name="slideDirection" mode="out-in">
      <section
        v-if="isMockupView"
        :key="`mockups-${activeGroup}`"
        class="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6"
        :aria-label="t('archive.mockupsLabel')"
      >
        <figure
          v-for="(item, index) in visibleImages"
          :key="item.image"
          class="m-0 group"
        >
          <button
            type="button"
            :data-archive-item-index="index"
            :aria-label="t('archive.openImageAria', { title: item.title })"
            aria-haspopup="dialog"
            class="motion-press relative block w-full aspect-[4/3] rounded-2xl overflow-hidden border border-line bg-surface cursor-zoom-in p-0"
            @click="showImage(index)"
          >
            <img
              :src="item.image"
              :alt="item.title"
              class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              :loading="index < 2 ? 'eager' : 'lazy'"
              decoding="async"
            />
            <span class="archive-art-open" aria-hidden="true">
              <ZoomIn class="w-3.5 h-3.5" :stroke-width="2" />
            </span>
          </button>
          <figcaption class="mt-2.5 text-[13px] font-semibold text-ink">
            {{ item.title }}
          </figcaption>
        </figure>
      </section>

      <section
        v-else
        :key="`art-${activeGroup}`"
        class="archive-art-grid"
        :aria-label="t('archive.artworksLabel')"
      >
        <figure v-for="(item, index) in visibleImages" :key="item.image">
          <button
            type="button"
            :data-archive-item-index="index"
            :aria-label="t('archive.openImageAria', { title: item.title })"
            aria-haspopup="dialog"
            class="group motion-press"
            @click="showImage(index)"
          >
            <img
              :src="archivePreviews[item.image] || item.image"
              :alt="item.title"
              :loading="index < 3 ? 'eager' : 'lazy'"
              decoding="async"
            />
            <span class="archive-art-open" aria-hidden="true">
              <ZoomIn class="w-3.5 h-3.5" :stroke-width="2" />
            </span>
          </button>
          <figcaption>{{ item.title }}</figcaption>
        </figure>
      </section>
    </Transition>

    <button
      v-if="filteredImages.length > 9"
      type="button"
      class="archive-show-more pill-link motion-press min-h-[44px]"
      :aria-expanded="expanded"
      @click="expanded = !expanded"
    >
      <Plus v-if="!expanded" class="w-4 h-4" :stroke-width="2.2" />
      <span>
        {{ expanded ? t('archive.showFewer') : t('archive.loadAll', { count: filteredImages.length }) }}
      </span>
    </button>

    <details class="archive-context process-details">
      <summary class="min-h-[44px]">
        <span>{{ t('archive.briefTitle') }}</span>
        <Plus class="w-4 h-4" :stroke-width="2" />
      </summary>
      <div>
        <p>{{ designDirectionText }}</p>
        <p><strong>{{ t('archive.responsibilities') }}</strong> {{ responsibilitiesText }}</p>
        <p v-if="scopeText"><strong>{{ t('archive.scope') }}</strong> {{ scopeText }}</p>
      </div>
    </details>

    <div class="archive-next">
      <RouterLink :to="lPath('/projects#brand-visual')" class="text-link min-h-[44px]">
        <ArrowLeft class="w-4 h-4 rtl-flip" :stroke-width="2" />
        <span>{{ t('archive.allBrandWork') }}</span>
      </RouterLink>
      <RouterLink :to="lPath(`/archive/${nextProject.id}`)" class="text-link min-h-[44px]" data-primary-action="true">
        <span>{{ t('archive.nextPrefix') }} {{ nextProject.name }}</span>
        <ArrowRight class="w-4 h-4 rtl-flip" :stroke-width="2" />
      </RouterLink>
    </div>

    <ImageLightboxModal
      :is-open="lightboxOpen"
      :src="selectedImage?.image || ''"
      :alt="selectedImage?.title || project.name"
      :caption="selectedImage?.title || ''"
      :counter-text="`${selectedIndex + 1} / ${filteredImages.length}`"
      :has-prev="selectedIndex > 0"
      :has-next="selectedIndex < filteredImages.length - 1"
      @prev="selectedIndex--"
      @next="selectedIndex++"
      @close="closeLightbox"
    />
  </main>
  <NotFoundView v-else />
</template>

<style scoped>
.archive-tab-pill {
  border-radius: 9px;
  background: var(--ink, #111214);
  z-index: 0;
}

.archive-tab-btn {
  position: relative;
  z-index: 1;
  min-height: 44px;
  padding: 8px 14px;
  border-radius: 9px;
  border: 0;
  background: transparent;
  font-size: 13px;
  font-weight: 700;
  color: var(--muted, #5C6069);
  cursor: pointer;
  transition: color 0.2s ease;
}

.archive-tab-btn[aria-pressed="true"] {
  color: var(--paper, #F6F6F4);
}
</style>
