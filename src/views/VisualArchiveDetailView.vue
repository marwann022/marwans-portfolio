<script setup>
import { computed, ref, watch } from 'vue';
import { RouterLink } from 'vue-router';
import { ArrowLeft, ArrowRight, Plus, ZoomIn } from 'lucide-vue-next';
import { archiveProjects, archiveKeys } from '@/data/gallery.js';
import { archivePresentation } from '@/data/projectPresentation.js';
import archivePreviews from '@/data/archivePreviews.json';
import ImageLightboxModal from '@/components/shared/ImageLightboxModal.vue';
import AnimatedNumber from '@/components/ui/AnimatedNumber.vue';
import NotFoundView from '@/views/NotFoundView.vue';
import { useSlidingIndicator } from '@/composables/useMotionPrimitives.js';

const props = defineProps({ slug: { type: String, required: true } });
const project = computed(() =>
  Object.hasOwn(archiveProjects, props.slug) ? archiveProjects[props.slug] : null
);
const meta = computed(() => (project.value ? archivePresentation[project.value.id] : null));
const hasStudioMockups = computed(() => Boolean(project.value?.studioMockups?.length));

const expanded = ref(false);
const activeGroup = ref('all');
const slideDirection = ref('slide-next');
const filterNavRef = ref(null);

watch(
  () => props.slug,
  () => {
    expanded.value = false;
    activeGroup.value = hasStudioMockups.value ? 'mockups' : 'all';
  },
  { immediate: true }
);

const groups = computed(() => {
  if (!project.value) return [];
  const baseGroups = (project.value.groups || [project.value]).map((group, index) => {
    const unique = new Map();
    [group.hero, ...(group.rows || []).flatMap((row) => row.items)]
      .filter(Boolean)
      .forEach((item) => unique.set(item.image, item));
    return {
      id: group.id || 'collection',
      title: group.title?.replace(/^\d+\s*\/\s*/, '') || 'Original Labels & Identity',
      items: [...unique.values()],
      index,
    };
  });

  if (hasStudioMockups.value) {
    return [
      {
        id: 'mockups',
        title: 'Product Mockups',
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

const { indicatorStyle } = useSlidingIndicator(filterNavRef, () => `${props.slug}:${activeGroup.value}`);

const allImages = computed(() => groups.value.flatMap((group) => group.items));
const activeGroupObj = computed(() =>
  groups.value.find((group) => group.id === activeGroup.value) || null
);
const filteredImages = computed(() =>
  activeGroup.value === 'all' ? allImages.value : activeGroupObj.value?.items || []
);
const isMockupView = computed(() => Boolean(activeGroupObj.value?.isMockupGrid));
const visibleImages = computed(() =>
  expanded.value ? filteredImages.value : filteredImages.value.slice(0, 9)
);

const selectedIndex = ref(0);
const lightboxOpen = ref(false);
const selectedImage = computed(() => filteredImages.value[selectedIndex.value]);

function showImage(index) {
  selectedIndex.value = index;
  lightboxOpen.value = true;
}

function filterGroup(id) {
  if (id === activeGroup.value) return;
  const oldIdx = tabOrder.value.indexOf(activeGroup.value);
  const newIdx = tabOrder.value.indexOf(id);
  slideDirection.value = newIdx >= oldIdx ? 'slide-next' : 'slide-prev';
  activeGroup.value = id;
  expanded.value = false;
}

const nextProject = computed(
  () => archiveProjects[archiveKeys[(archiveKeys.indexOf(props.slug) + 1) % archiveKeys.length]]
);
</script>

<template>
  <main v-if="project && meta" class="archive-page page-shell" :style="{ '--project-color': meta.color }">
    <div class="case-breadcrumb">
      <RouterLink to="/projects#brand-visual" class="inline-flex items-center gap-2 motion-press">
        <ArrowLeft class="w-4 h-4" :stroke-width="2" />
        <span>Brand &amp; Visual Design</span>
      </RouterLink>
      <span class="font-mono">{{ project.year }}</span>
    </div>

    <header class="archive-heading">
      <p class="section-eyebrow font-mono">{{ meta.type }}</p>
      <h1>{{ project.name }}</h1>
      <p>{{ project.role }} <span aria-hidden="true">·</span> {{ project.tools.join(' / ') }}</p>
    </header>

    <!-- Studio Mockup Showcase Hero -->
    <section class="mb-8 sm:mb-10" aria-label="Studio showcase">
      <div class="rounded-2xl overflow-hidden border border-line bg-surface shadow-sm">
        <div class="aspect-[16/9] sm:aspect-[21/10] w-full overflow-hidden bg-surface-2">
          <img
            :src="meta.cover"
            :alt="`${project.name} studio mockup presentation`"
            class="w-full h-full object-cover"
            loading="eager"
            decoding="async"
          />
        </div>
        <div class="px-5 py-4 sm:px-6 sm:py-5 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p class="text-[14px] sm:text-[15px] text-ink font-medium m-0 max-w-[680px]">
            {{ project.summary }}
          </p>
          <span class="font-mono text-[11px] uppercase tracking-wider text-muted shrink-0">
            <AnimatedNumber :value="filteredImages.length" /> {{ isMockupView ? 'Product Mockups' : 'Artworks' }}
          </span>
        </div>
      </div>
    </section>

    <!-- 02 — Sliding Tab Indicator Filter Bar -->
    <nav
      v-if="groups.length > 1"
      ref="filterNavRef"
      class="archive-tabs-bar relative inline-flex flex-wrap items-center gap-1 p-1 mb-7 rounded-xl border border-line bg-surface"
      aria-label="Filter visual collection"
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
        All artwork
      </button>
      <button
        v-for="group in groups"
        :key="group.id"
        type="button"
        data-tab-item
        class="archive-tab-btn motion-press"
        :aria-pressed="activeGroup === group.id"
        @click="filterGroup(group.id)"
      >
        {{ group.title }}
      </button>
    </nav>

    <!-- 09 — Direction-Aware Tab Content Slide -->
    <Transition :name="slideDirection" mode="out-in">
      <section
        v-if="isMockupView"
        :key="`mockups-${activeGroup}`"
        class="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6"
        aria-label="Product mockup showcase"
      >
        <figure
          v-for="(item, index) in visibleImages"
          :key="item.image"
          class="m-0 group"
        >
          <button
            type="button"
            :aria-label="`Open image: ${item.title}`"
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
        aria-label="Visual artwork collection"
      >
        <figure v-for="(item, index) in visibleImages" :key="item.image">
          <button
            type="button"
            :aria-label="`Open image: ${item.title}`"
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
      class="archive-show-more pill-link motion-press"
      :aria-expanded="expanded"
      @click="expanded = !expanded"
    >
      <Plus v-if="!expanded" class="w-4 h-4" :stroke-width="2.2" />
      <span>{{ expanded ? 'Show fewer artworks' : `Load all ${filteredImages.length} artworks` }}</span>
    </button>

    <details class="archive-context process-details">
      <summary>
        <span>The brief &amp; my role</span>
        <Plus class="w-4 h-4" :stroke-width="2" />
      </summary>
      <div>
        <p>{{ project.designDirection }}</p>
        <p><strong>Responsibilities:</strong> {{ project.responsibilities }}</p>
        <p v-if="project.scope"><strong>Scope:</strong> {{ project.scope }}</p>
      </div>
    </details>

    <div class="archive-next">
      <RouterLink to="/projects#brand-visual" class="text-link">
        <ArrowLeft class="w-4 h-4" :stroke-width="2" />
        <span>All brand &amp; visual work</span>
      </RouterLink>
      <RouterLink :to="`/archive/${nextProject.id}`" class="text-link">
        <span>Next: {{ nextProject.name }}</span>
        <ArrowRight class="w-4 h-4" :stroke-width="2" />
      </RouterLink>
    </div>

    <ImageLightboxModal
      :is-open="lightboxOpen"
      :src="selectedImage?.image || ''"
      :caption="selectedImage?.title || ''"
      :counter-text="`${selectedIndex + 1} / ${filteredImages.length}`"
      :has-prev="selectedIndex > 0"
      :has-next="selectedIndex < filteredImages.length - 1"
      @prev="selectedIndex--"
      @next="selectedIndex++"
      @close="lightboxOpen = false"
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
  padding: 8px 16px;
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
