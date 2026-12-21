<script setup>
import { computed, ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { ArrowUpRight, Plus, ChevronUp } from 'lucide-vue-next';
import { projects, projectKeys } from '@/data/projects.js';
import { gallery } from '@/data/gallery.js';
import { getPresentation } from '@/data/projectPresentation.js';
import ProjectCard from '@/components/shared/ProjectCard.vue';

const route = useRoute();
const INITIAL_PRODUCT_COUNT = 4;
const showAllProducts = ref(false);

const productEntries = computed(() =>
  projectKeys.map((id) => ({
    project: projects[id],
    category: getPresentation(id).category,
    archive: false,
  }))
);

const brandEntries = computed(() =>
  gallery.map((project) => ({
    project,
    category: 'visual',
    archive: true,
  }))
);

const visibleProducts = computed(() =>
  showAllProducts.value
    ? productEntries.value
    : productEntries.value.slice(0, INITIAL_PRODUCT_COUNT)
);

const remainingProductCount = computed(() =>
  Math.max(0, productEntries.value.length - INITIAL_PRODUCT_COUNT)
);

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

onMounted(() => {
  if (route.query.type === 'visual' || route.hash === '#creative-archive' || route.hash === '#brand-visual') {
    window.setTimeout(() => scrollToSection('brand-visual'), 120);
  }
});
</script>

<template>
  <main class="work-index page-shell">
    <header class="work-index-heading">
      <p class="section-eyebrow font-mono">PROJECTS / {{ new Date().getFullYear() }}</p>
      <div class="work-index-title">
        <h1 class="display-heading">Selected Work<span>.</span></h1>
        <p class="editorial-note">
          {{ productEntries.length }} product &amp; web case studies · {{ brandEntries.length }} brand &amp; graphic systems
        </p>
      </div>
    </header>

    <!-- Quick Section Jump Bar -->
    <nav class="work-filters" aria-label="Jump to project category">
      <button
        type="button"
        aria-pressed="true"
        data-cursor="action"
        @click="scrollToSection('product-ui')"
      >
        Product Design &amp; UI/UX
        <span class="font-mono">{{ productEntries.length }}</span>
      </button>
      <button
        type="button"
        aria-pressed="false"
        data-cursor="action"
        @click="scrollToSection('brand-visual')"
      >
        Brand Identity &amp; Graphic Design
        <span class="font-mono">{{ brandEntries.length }}</span>
      </button>
    </nav>

    <!-- SECTION 01: Product Design, Websites & Figma UI/UX (4 initially + Load More) -->
    <section id="product-ui" class="scroll-mt-36" aria-labelledby="product-ui-heading">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 mb-6 border-b border-line">
        <div>
          <p class="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-accent m-0">
            01 — PRODUCT DESIGN &amp; UI/UX
          </p>
          <h2 id="product-ui-heading" class="mt-1 text-[clamp(24px,3vw,34px)] font-extrabold tracking-[-0.03em] text-ink m-0">
            Websites, SaaS &amp; Figma Systems
          </h2>
        </div>
        <span class="font-mono text-[11px] text-muted">
          Showing {{ visibleProducts.length }} of {{ productEntries.length }}
        </span>
      </div>

      <div class="work-grid" id="selected-work">
        <ProjectCard
          v-for="(entry, index) in visibleProducts"
          :key="entry.project.id"
          :project="entry.project"
          :archive="false"
          :eager="index < 2"
        />
      </div>

      <div v-if="remainingProductCount > 0" class="mt-8 flex justify-center">
        <button
          type="button"
          data-cursor="action"
          :aria-expanded="showAllProducts"
          class="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 py-3 rounded-xl border border-ink bg-surface text-ink font-bold text-[14px] hover:bg-ink hover:text-paper active:scale-[0.98] transition-all cursor-pointer"
          @click="showAllProducts = !showAllProducts"
        >
          <ChevronUp v-if="showAllProducts" class="w-4 h-4" :stroke-width="2.2" />
          <Plus v-else class="w-4 h-4" :stroke-width="2.2" />
          <span>
            {{ showAllProducts ? 'Show Less' : `Load More Projects (+${remainingProductCount})` }}
          </span>
        </button>
      </div>
    </section>

    <!-- SECTION 02: Brand Identity, Packaging & Graphic Design (All 3 with studio mockups) -->
    <section id="brand-visual" class="mt-16 sm:mt-20 pt-10 border-t border-line scroll-mt-36" aria-labelledby="brand-visual-heading">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 mb-6 border-b border-line">
        <div>
          <p class="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-accent m-0">
            02 — BRAND IDENTITY &amp; GRAPHIC DESIGN
          </p>
          <h2 id="brand-visual-heading" class="mt-1 text-[clamp(24px,3vw,34px)] font-extrabold tracking-[-0.03em] text-ink m-0">
            Logos, Packaging &amp; Visual Campaigns
          </h2>
        </div>
        <span class="font-mono text-[11px] text-muted">
          {{ brandEntries.length }} Visual Collections
        </span>
      </div>

      <div class="brand-grid">
        <ProjectCard
          v-for="entry in brandEntries"
          :key="entry.project.id"
          :project="entry.project"
          :archive="true"
        />
      </div>
    </section>

    <div class="work-bottom-note">
      <span>Every project documents real scope, visual direction, and execution.</span>
      <a href="mailto:marwanelgammal0@gmail.com" class="text-link" data-cursor="action">
        <span>Discuss a role or project</span>
        <ArrowUpRight class="w-4 h-4" :stroke-width="2" />
      </a>
    </div>
  </main>
</template>

<style scoped>
.brand-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 18px;
}

@media (min-width: 768px) {
  .brand-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 22px;
  }
}

.brand-grid :deep(.studio-cover-frame) {
  height: auto;
  aspect-ratio: 3 / 2;
}
</style>
