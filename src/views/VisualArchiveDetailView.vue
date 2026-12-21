<script setup>
import { computed, ref } from 'vue';
import { RouterLink } from 'vue-router';
import { ArrowLeft, ArrowRight, Plus, ZoomIn } from 'lucide-vue-next';
import { archiveProjects, archiveKeys } from '@/data/gallery.js';
import { archivePresentation } from '@/data/projectPresentation.js';
import archivePreviews from '@/data/archivePreviews.json';
import ImageLightboxModal from '@/components/shared/ImageLightboxModal.vue';
import NotFoundView from '@/views/NotFoundView.vue';

const props = defineProps({ slug: { type: String, required: true } });
const project = computed(() =>
  Object.hasOwn(archiveProjects, props.slug) ? archiveProjects[props.slug] : null
);
const meta = computed(() => (project.value ? archivePresentation[project.value.id] : null));

const expanded = ref(false);
const activeGroup = ref('all');

const groups = computed(() => {
  if (!project.value) return [];
  return (project.value.groups || [project.value]).map((group, index) => {
    const unique = new Map();
    [group.hero, ...(group.rows || []).flatMap((row) => row.items)]
      .filter(Boolean)
      .forEach((item) => unique.set(item.image, item));
    return {
      id: group.id || 'collection',
      title: group.title?.replace(/^\d+\s*\/\s*/, '') || 'The collection',
      items: [...unique.values()],
      index,
    };
  });
});

const allImages = computed(() => groups.value.flatMap((group) => group.items));
const filteredImages = computed(() =>
  activeGroup.value === 'all'
    ? allImages.value
    : groups.value.find((group) => group.id === activeGroup.value)?.items || []
);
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
      <RouterLink to="/projects#brand-visual" class="inline-flex items-center gap-2">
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
            {{ allImages.length }} Artworks
          </span>
        </div>
      </div>
    </section>

    <nav v-if="groups.length > 1" class="archive-filters" aria-label="Filter visual collection">
      <button type="button" :aria-pressed="activeGroup === 'all'" @click="filterGroup('all')">
        All artwork
      </button>
      <button
        v-for="group in groups"
        :key="group.id"
        type="button"
        :aria-pressed="activeGroup === group.id"
        @click="filterGroup(group.id)"
      >
        {{ group.title }}
      </button>
    </nav>

    <section class="archive-art-grid" aria-label="Visual artwork collection">
      <figure v-for="(item, index) in visibleImages" :key="item.image" data-reveal>
        <button
          type="button"
          :aria-label="`Open image: ${item.title}`"
          aria-haspopup="dialog"
          class="group"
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

    <button
      v-if="filteredImages.length > 9"
      type="button"
      class="archive-show-more pill-link"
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
