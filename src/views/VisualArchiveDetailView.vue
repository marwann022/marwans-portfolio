<script setup>
import { computed, nextTick, ref, watch } from 'vue';
import CampaignCover from '@/components/shared/CampaignCover.vue';
import { RouterLink } from 'vue-router';
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Plus, ZoomIn } from 'lucide-vue-next';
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
const teaserSlideIndex = ref(0);

watch(
  () => props.slug,
  (slug) => {
    teaserSlideIndex.value = 0;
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
      layout: group.layout || 'grid',
      title: displayTitle,
      fullTitle: locGroupTitles[id] || rawTitle,
      items: [...unique.values()].map(item => locale.value === 'ar' && item.titleAr
        ? { ...item, title: item.titleAr }
        : item),
      index,
    };
  });

  if (hasStudioMockups.value) {
    return [
      {
        id: 'mockups',
        layout: 'mockups',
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

const isCampaignArchive = computed(() =>
  Boolean(project.value?.reels?.length || project.value?.reel || groups.value.some((g) => g.layout === 'carousel'))
);

const campaignVideos = computed(() => {
  if (project.value?.reels?.length) {
    return project.value.reels.map((vid) => ({
      ...vid,
      title: locale.value === 'ar' ? vid.titleAr : vid.titleEn,
      desc: locale.value === 'ar' ? vid.descAr : vid.descEn,
    }));
  }
  return [];
});

const launchGroup = computed(() => groups.value.find((g) => g.layout === 'editorial') || null);
const carouselGroup = computed(() => groups.value.find((g) => g.layout === 'carousel') || null);
const storiesGroup = computed(() => groups.value.find((g) => g.layout === 'stories') || null);
const currentTeaserSlide = computed(
  () => carouselGroup.value?.items?.[teaserSlideIndex.value] || carouselGroup.value?.items?.[0] || null
);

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

function openArtworkByImage(imageSrc) {
  const idx = filteredImages.value.findIndex((item) => item.image === imageSrc);
  showImage(idx >= 0 ? idx : 0);
}

function prevTeaserSlide() {
  if (teaserSlideIndex.value > 0) teaserSlideIndex.value -= 1;
}

function nextTeaserSlide() {
  const max = (carouselGroup.value?.items?.length || 1) - 1;
  if (teaserSlideIndex.value < max) teaserSlideIndex.value += 1;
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
          <CampaignCover v-if="meta.panels" :panels="meta.panels" :label="meta.type" eager />
          <img
            v-else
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
            <RouterLink v-if="project.id === 'marketing212'" :to="lPath('/projects/franchise212')" class="text-link min-h-[44px] mt-2 w-fit flex">
              {{ t('relatedWork.website') }}
              <ArrowRight class="w-4 h-4 rtl-flip" aria-hidden="true" />
            </RouterLink>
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
      <!-- Structured Campaign Showcase (212°F Social Campaign) -->
      <div
        v-if="isCampaignArchive"
        :key="`campaign-${activeGroup}`"
        class="space-y-10 sm:space-y-14"
      >
        <!-- 1. Flagship Posters (3-Column 4:5 Editorial Grid) -->
        <section
          v-if="launchGroup && (activeGroup === 'all' || activeGroup === launchGroup.id)"
          class="space-y-4"
          :aria-label="launchGroup.title"
        >
          <div class="flex flex-wrap items-end justify-between gap-2 border-b border-line pb-3">
            <div>
              <p class="font-mono text-[11px] font-bold uppercase tracking-widest text-muted m-0">
                {{ t('relatedWork.launchKicker') }}
              </p>
              <h2 class="mt-1 text-[22px] sm:text-[26px] font-extrabold tracking-[-0.03em] text-ink m-0">
                {{ launchGroup.title }}
              </h2>
            </div>
            <span class="font-mono text-xs text-muted">
              {{ String(launchGroup.items.length).padStart(2, '0') }} {{ t('archive.artworksLabel') }}
            </span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <figure
              v-for="(item, idx) in launchGroup.items"
              :key="item.image"
              class="m-0 group"
            >
              <button
                type="button"
                :data-archive-item-index="idx"
                :aria-label="t('archive.openImageAria', { title: item.title })"
                aria-haspopup="dialog"
                class="motion-press relative block w-full aspect-[4/5] rounded-2xl overflow-hidden border border-line bg-surface-2 cursor-zoom-in p-0 shadow-sm"
                @click="openArtworkByImage(item.image)"
              >
                <img
                  :src="archivePreviews[item.image] || item.image"
                  :alt="item.title"
                  class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.025]"
                  loading="eager"
                  decoding="async"
                />
                <span class="archive-art-open" aria-hidden="true">
                  <ZoomIn class="w-3.5 h-3.5" :stroke-width="2" />
                </span>
              </button>
              <figcaption class="mt-3 text-[13.5px] font-semibold text-ink">
                {{ item.title }}
              </figcaption>
            </figure>
          </div>
        </section>

        <!-- 2. Cinematic Campaign Films (Dark Navy Stage) -->
        <section
          v-if="campaignVideos.length && (activeGroup === 'all' || activeGroup === project.reel?.group)"
          class="rounded-2xl border border-[#1f324a] bg-[#101c2b] text-[#f4f7fb] p-6 sm:p-8 lg:p-10 shadow-sm space-y-6"
          aria-labelledby="campaign-reel"
        >
          <div class="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
            <div>
              <p class="font-mono text-[11px] font-bold uppercase tracking-widest text-[#f2ca68] m-0">
                {{ t('relatedWork.reelKicker') }}
              </p>
              <h2 id="campaign-reel" class="mt-1 text-[clamp(22px,3vw,30px)] font-extrabold tracking-[-0.03em] text-white m-0">
                {{ t('relatedWork.reel') }}
              </h2>
            </div>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="channel in project.tools"
                :key="channel"
                class="px-3 py-1 rounded-lg bg-white/8 border border-white/12 font-mono text-[11px] font-semibold text-white/90"
              >
                {{ channel }}
              </span>
            </div>
          </div>

          <div
            v-if="campaignVideos.length === 1"
            class="grid grid-cols-1 md:grid-cols-[minmax(0,320px)_1fr] gap-6 sm:gap-10 items-center"
          >
            <figure class="m-0 mx-auto w-full max-w-[320px] rounded-2xl border border-white/15 bg-[#0a131f] overflow-hidden shadow-2xl">
              <video
                class="w-full block aspect-[9/16] bg-black object-cover"
                :src="campaignVideos[0].src"
                :poster="campaignVideos[0].poster"
                controls
                playsinline
                preload="metadata"
              />
            </figure>
            <div class="space-y-4">
              <h3 class="text-[clamp(20px,2.4vw,28px)] font-extrabold tracking-[-0.02em] text-white m-0">
                {{ campaignVideos[0].title }}
              </h3>
              <p class="text-[15px] sm:text-[16px] leading-relaxed text-[#cbd6e4] m-0 max-w-[540px]">
                {{ campaignVideos[0].desc }}
              </p>
              <p class="text-[13.5px] leading-relaxed text-[#9cb0c9] m-0 max-w-[540px]">
                {{ t('relatedWork.reelDescription') }}
              </p>
            </div>
          </div>

          <div v-else class="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            <figure
              v-for="vid in campaignVideos"
              :key="vid.id"
              class="m-0 rounded-2xl border border-white/10 bg-[#0a131f] overflow-hidden flex flex-col"
            >
              <video
                class="w-full block aspect-video bg-black object-cover"
                :src="vid.src"
                :poster="vid.poster"
                controls
                playsinline
                preload="metadata"
              />
              <figcaption class="p-4 sm:p-5 space-y-1.5">
                <h3 class="text-[16px] font-bold text-white m-0">{{ vid.title }}</h3>
                <p class="text-[13.5px] leading-relaxed text-[#cbd6e4] m-0">{{ vid.desc }}</p>
              </figcaption>
            </figure>
          </div>
        </section>

        <!-- 3. Interactive 7-Slide Five-Sectors Carousel Viewer -->
        <section
          v-if="carouselGroup && currentTeaserSlide && (activeGroup === 'all' || activeGroup === carouselGroup.id)"
          class="space-y-5"
          :aria-label="carouselGroup.title"
        >
          <div class="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-3">
            <div>
              <p class="font-mono text-[11px] font-bold uppercase tracking-widest text-muted m-0">
                {{ t('relatedWork.teaserKicker') }}
              </p>
              <h2 class="mt-1 text-[22px] sm:text-[26px] font-extrabold tracking-[-0.03em] text-ink m-0">
                {{ carouselGroup.title }}
              </h2>
              <p class="mt-1 text-[13.5px] text-muted m-0">
                {{ t('relatedWork.teaserHint') }}
              </p>
            </div>
            <div class="flex items-center gap-2">
              <span class="font-mono text-xs font-bold text-ink px-2.5 py-1 rounded-lg bg-surface-2 border border-line">
                {{ String(teaserSlideIndex + 1).padStart(2, '0') }} / {{ String(carouselGroup.items.length).padStart(2, '0') }}
              </span>
              <button
                type="button"
                class="w-10 h-10 rounded-xl border border-line bg-surface text-ink inline-flex items-center justify-center cursor-pointer transition-colors hover:border-line-strong disabled:opacity-40 disabled:cursor-default"
                :disabled="teaserSlideIndex === 0"
                :aria-label="t('relatedWork.prevSlide')"
                @click="prevTeaserSlide"
              >
                <ChevronLeft class="w-4 h-4 rtl-flip" :stroke-width="2" />
              </button>
              <button
                type="button"
                class="w-10 h-10 rounded-xl border border-line bg-surface text-ink inline-flex items-center justify-center cursor-pointer transition-colors hover:border-line-strong disabled:opacity-40 disabled:cursor-default"
                :disabled="teaserSlideIndex >= carouselGroup.items.length - 1"
                :aria-label="t('relatedWork.nextSlide')"
                @click="nextTeaserSlide"
              >
                <ChevronRight class="w-4 h-4 rtl-flip" :stroke-width="2" />
              </button>
            </div>
          </div>

          <div class="rounded-2xl border border-line bg-surface overflow-hidden">
            <div class="p-4 sm:p-6 md:p-8 bg-surface-2/70 flex flex-col items-center">
              <button
                type="button"
                class="group relative block w-full max-w-[440px] aspect-[4/5] rounded-2xl overflow-hidden border border-line bg-surface shadow-md cursor-zoom-in p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                :aria-label="t('archive.openImageAria', { title: currentTeaserSlide.title })"
                aria-haspopup="dialog"
                @click="openArtworkByImage(currentTeaserSlide.image)"
              >
                <img
                  :src="archivePreviews[currentTeaserSlide.image] || currentTeaserSlide.image"
                  :alt="currentTeaserSlide.title"
                  class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  loading="eager"
                  decoding="async"
                />
                <span class="archive-art-open" aria-hidden="true">
                  <ZoomIn class="w-3.5 h-3.5" :stroke-width="2" />
                </span>
              </button>
            </div>

            <div class="px-4 py-3.5 sm:px-6 sm:py-4 border-t border-line bg-surface flex flex-wrap items-center justify-between gap-3">
              <div class="flex items-center gap-3 min-w-0">
                <span class="font-mono text-xs font-bold text-accent shrink-0">
                  {{ String(teaserSlideIndex + 1).padStart(2, '0') }}
                </span>
                <p class="text-[14px] sm:text-[15px] font-bold text-ink m-0 truncate">
                  {{ currentTeaserSlide.title }}
                </p>
              </div>
              <button
                type="button"
                data-primary-action="true"
                class="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-muted hover:text-ink cursor-pointer"
                @click="openArtworkByImage(currentTeaserSlide.image)"
              >
                <span>{{ t('relatedWork.openSlide') }}</span>
                <ZoomIn class="w-3.5 h-3.5" :stroke-width="2" />
              </button>
            </div>
          </div>

          <div class="grid grid-cols-3 sm:grid-cols-7 gap-2.5">
            <button
              v-for="(slide, sIdx) in carouselGroup.items"
              :key="slide.image"
              type="button"
              :aria-pressed="teaserSlideIndex === sIdx"
              :aria-label="`${String(sIdx + 1).padStart(2, '0')} — ${slide.title}`"
              :class="[
                'group relative aspect-[4/5] rounded-xl overflow-hidden border bg-surface-2 p-0 cursor-pointer transition-all',
                teaserSlideIndex === sIdx
                  ? 'border-ink ring-2 ring-ink shadow-sm'
                  : 'border-line opacity-75 hover:opacity-100 hover:border-line-strong'
              ]"
              @click="teaserSlideIndex = sIdx"
            >
              <img
                :src="archivePreviews[slide.image] || slide.image"
                :alt="slide.title"
                class="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
              <span class="absolute bottom-1.5 start-1.5 px-1.5 py-0.5 rounded bg-ink/80 text-paper font-mono text-[10px] font-bold">
                {{ String(sIdx + 1).padStart(2, '0') }}
              </span>
            </button>
          </div>
        </section>

        <!-- 4. Vertical Instagram Stories (9:16 4-Column Strip) -->
        <section
          v-if="storiesGroup && (activeGroup === 'all' || activeGroup === storiesGroup.id)"
          class="space-y-4"
          :aria-label="storiesGroup.title"
        >
          <div class="flex flex-wrap items-end justify-between gap-2 border-b border-line pb-3">
            <div>
              <p class="font-mono text-[11px] font-bold uppercase tracking-widest text-muted m-0">
                {{ t('relatedWork.storiesKicker') }}
              </p>
              <h2 class="mt-1 text-[22px] sm:text-[26px] font-extrabold tracking-[-0.03em] text-ink m-0">
                {{ storiesGroup.title }}
              </h2>
            </div>
            <span class="font-mono text-xs text-muted">
              0{{ storiesGroup.items.length }} · 9:16
            </span>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5">
            <figure
              v-for="item in storiesGroup.items"
              :key="item.image"
              class="m-0 group"
            >
              <button
                type="button"
                :aria-label="t('archive.openImageAria', { title: item.title })"
                aria-haspopup="dialog"
                class="motion-press relative block w-full aspect-[9/16] rounded-2xl overflow-hidden border border-line bg-surface-2 cursor-zoom-in p-0 shadow-sm"
                @click="openArtworkByImage(item.image)"
              >
                <img
                  :src="archivePreviews[item.image] || item.image"
                  :alt="item.title"
                  class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                  decoding="async"
                />
                <span class="archive-art-open" aria-hidden="true">
                  <ZoomIn class="w-3.5 h-3.5" :stroke-width="2" />
                </span>
              </button>
              <figcaption class="mt-2.5 text-[12.5px] font-semibold text-ink leading-snug">
                {{ item.title }}
              </figcaption>
            </figure>
          </div>
        </section>
      </div>

      <!-- Studio Mockups View (e.g. Moon) -->
      <section
        v-else-if="isMockupView"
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

      <!-- Standard Artwork Grid (IEEE, Cela, Moon Originals) -->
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
      v-if="!isCampaignArchive && filteredImages.length > 9"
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
        <span>{{ t('archive.nextPrefix') }} {{ locale === 'ar' ? getLocalizedArchiveContent(nextProject, archivePresentation[nextProject.id], locale).name : nextProject.name }}</span>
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
