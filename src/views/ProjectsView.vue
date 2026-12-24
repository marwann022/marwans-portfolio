<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { ArrowUpRight, Plus, ChevronUp, GripVertical, EyeOff, RotateCcw } from 'lucide-vue-next';
import { projects, projectKeys } from '@/data/projects.js';
import { gallery } from '@/data/gallery.js';
import { getPresentation } from '@/data/projectPresentation.js';
import { sortProjectEntries } from '@/lib/projectOrdering.js';
import ProjectCard from '@/components/shared/ProjectCard.vue';
import AnimatedNumber from '@/components/ui/AnimatedNumber.vue';
import UndoToast from '@/components/ui/UndoToast.vue';
import { useSlidingIndicator } from '@/composables/useMotionPrimitives.js';
import {
  projectsViewState,
  persistProjectsViewState,
  markOpenedFromProjects,
  consumeReturnToProjects,
} from '@/composables/useViewState.js';
import { useI18n, formatRemainingProjects } from '@/i18n/index.js';

const route = useRoute();
const { t, locale } = useI18n();

const INITIAL_PRODUCT_COUNT = 4;

// Detect fine pointer + hover capability so touch screens never get invisible overlays or accidental drags
const canReorder = ref(false);
let pointerMql = null;
function updatePointerCapability() {
  if (typeof window === 'undefined' || !window.matchMedia) {
    canReorder.value = false;
    return;
  }
  canReorder.value = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

// Session-backed state
const showAllProducts = computed({
  get: () => projectsViewState.showAllProducts,
  set: (v) => {
    projectsViewState.showAllProducts = v;
    persistProjectsViewState();
  },
});

const sortMode = computed({
  get: () => projectsViewState.sortMode,
  set: (v) => {
    projectsViewState.sortMode = v;
    persistProjectsViewState();
  },
});

const customOrder = computed({
  get: () => (projectsViewState.customOrder.length ? projectsViewState.customOrder : [...projectKeys]),
  set: (v) => {
    projectsViewState.customOrder = v;
    persistProjectsViewState();
  },
});

const hiddenIds = computed({
  get: () => projectsViewState.hiddenIds,
  set: (v) => {
    projectsViewState.hiddenIds = v;
    persistProjectsViewState();
  },
});

const draggingId = ref(null);
const dragOverId = ref(null);
const activeSection = ref('product-ui');
const liveAnnouncement = ref('');

// 13 — Animated Undo state
const undoOpen = ref(false);
const undoMessage = ref('');
const undoKey = ref(0);
let undoCallback = null;
let undoTimer = 0;

function showUndoToast(message, onUndo) {
  undoMessage.value = message;
  undoCallback = onUndo;
  undoKey.value += 1;
  undoOpen.value = true;
  window.clearTimeout(undoTimer);
  undoTimer = window.setTimeout(() => {
    undoOpen.value = false;
  }, 5500);
}

function handleUndo() {
  if (undoCallback) undoCallback();
  undoCallback = null;
  undoOpen.value = false;
  window.clearTimeout(undoTimer);
}

function dismissUndo() {
  undoOpen.value = false;
  window.clearTimeout(undoTimer);
}

const sortTabsRef = ref(null);
const sortOptions = computed(() => [
  { id: 'featured', label: t('projects.sortFeatured') },
  { id: 'newest', label: t('projects.sortNewest') },
  { id: 'alpha', label: t('projects.sortAlpha') },
]);
const { indicatorStyle: sortIndicatorStyle } = useSlidingIndicator(
  sortTabsRef,
  () => `${locale.value}:${sortMode.value}`
);

const productEntries = computed(() => {
  const base = projectKeys
    .filter((id) => !hiddenIds.value.includes(id))
    .map((id) => ({
      id,
      project: projects[id],
      category: getPresentation(id).category,
      archive: false,
    }));

  return sortProjectEntries(base, sortMode.value, customOrder.value, locale.value);
});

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

const loadMoreLabel = computed(() => {
  if (showAllProducts.value) return t('projects.showLess');
  return formatRemainingProjects(remainingProductCount.value, locale.value);
});

const summaryLine = computed(() =>
  t('projects.summary', {
    products: productEntries.value.length,
    brands: brandEntries.value.length,
  })
);

const showingCountLabel = computed(() =>
  t('projects.showingCount', {
    visible: visibleProducts.value.length,
    total: productEntries.value.length,
  })
);

const collectionsCountLabel = computed(() =>
  t('projects.collectionsCount', {
    count: brandEntries.value.length,
  })
);

function announceListState() {
  liveAnnouncement.value = t('projects.announcedCount', {
    visible: visibleProducts.value.length,
    total: productEntries.value.length,
  });
}

function setSort(mode) {
  sortMode.value = mode;
  announceListState();
}

function toggleShowAll(event) {
  const trigger = event?.currentTarget;
  const beforeTop = trigger ? trigger.getBoundingClientRect().top : null;
  const nextExpanded = !showAllProducts.value;
  showAllProducts.value = nextExpanded;
  announceListState();

  if (!nextExpanded && beforeTop !== null) {
    nextTick(() => {
      if (!trigger) return;
      const afterTop = trigger.getBoundingClientRect().top;
      const delta = afterTop - beforeTop;
      if (Math.abs(delta) > 4) {
        window.scrollBy({ top: delta, behavior: 'instant' });
      }
    });
  }
}

// 11 — Drag and Drop Reordering with FLIP + Undo (desktop hover/fine-pointer only)
function onDragStart(id, event) {
  if (!canReorder.value) {
    event.preventDefault();
    return;
  }
  draggingId.value = id;
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', id);
  }
}

function onDragOver(id, event) {
  if (!canReorder.value) return;
  event.preventDefault();
  if (draggingId.value && draggingId.value !== id) {
    dragOverId.value = id;
  }
}

function onDrop(targetId, event) {
  if (!canReorder.value) return;
  event.preventDefault();
  const sourceId = draggingId.value;
  draggingId.value = null;
  dragOverId.value = null;
  if (!sourceId || sourceId === targetId) return;

  const prevMode = sortMode.value;
  const prevOrder = [...customOrder.value];

  const currentIds = productEntries.value.map((e) => e.id);
  const fromIdx = currentIds.indexOf(sourceId);
  const toIdx = currentIds.indexOf(targetId);
  if (fromIdx === -1 || toIdx === -1) return;

  currentIds.splice(fromIdx, 1);
  currentIds.splice(toIdx, 0, sourceId);

  const rest = projectKeys.filter((k) => !currentIds.includes(k));
  customOrder.value = [...currentIds, ...rest];
  sortMode.value = 'custom';

  const movedName = projects[sourceId]?.name || 'Project';
  showUndoToast(t('projects.undoReordered', { name: movedName }), () => {
    customOrder.value = prevOrder;
    sortMode.value = prevMode;
  });
}

function onDragEnd() {
  draggingId.value = null;
  dragOverId.value = null;
}

// 13 — Hide Card + Animated Undo
function hideProject(id) {
  const prevHidden = [...hiddenIds.value];
  const name = projects[id]?.name || 'Project';
  hiddenIds.value = [...hiddenIds.value, id];
  announceListState();

  showUndoToast(t('projects.undoHid', { name }), () => {
    hiddenIds.value = prevHidden;
    announceListState();
  });
}

function restoreAllHidden() {
  const prevHidden = [...hiddenIds.value];
  hiddenIds.value = [];
  announceListState();
  showUndoToast(t('projects.undoRestored'), () => {
    hiddenIds.value = prevHidden;
    announceListState();
  });
}

function onOpenProjectCard(projectId) {
  markOpenedFromProjects(projectId);
}

function scrollToSection(id, event) {
  if (event) event.preventDefault();
  activeSection.value = id;
  const el = document.getElementById(id);
  if (el) {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    if (window.history?.replaceState) {
      const nextUrl = `${window.location.pathname}${window.location.search}#${id}`;
      window.history.replaceState(window.history.state, '', nextUrl);
    }
  }
}

let sectionObserver = null;

onMounted(async () => {
  updatePointerCapability();
  if (typeof window !== 'undefined' && window.matchMedia) {
    pointerMql = window.matchMedia('(hover: hover) and (pointer: fine)');
    pointerMql.addEventListener?.('change', updatePointerCapability);
  }

  if (typeof IntersectionObserver !== 'undefined') {
    sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            activeSection.value = entry.target.id;
          }
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: 0.05 }
    );
    const prodEl = document.getElementById('product-ui');
    const brandEl = document.getElementById('brand-visual');
    if (prodEl) sectionObserver.observe(prodEl);
    if (brandEl) sectionObserver.observe(brandEl);
  }

  const returnId = consumeReturnToProjects();
  if (returnId) {
    const prodIdx = productEntries.value.findIndex((e) => e.id === returnId);
    if (prodIdx >= INITIAL_PRODUCT_COUNT && !showAllProducts.value) {
      showAllProducts.value = true;
    }
    await nextTick();
    const targetCard = document.querySelector(`[data-project-card-id="${returnId}"]`);
    if (targetCard) {
      targetCard.scrollIntoView({ behavior: 'instant', block: 'center' });
      targetCard.focus({ preventScroll: true });
      return;
    }
  }

  if (route.query.type === 'visual' || route.hash === '#creative-archive' || route.hash === '#brand-visual') {
    window.setTimeout(() => scrollToSection('brand-visual'), 100);
  }
});

watch(
  () => route.hash,
  (hash) => {
    if (hash === '#brand-visual' || hash === '#creative-archive') {
      activeSection.value = 'brand-visual';
    } else if (hash === '#product-ui') {
      activeSection.value = 'product-ui';
    }
  }
);

onUnmounted(() => {
  window.clearTimeout(undoTimer);
  sectionObserver?.disconnect();
  pointerMql?.removeEventListener?.('change', updatePointerCapability);
});
</script>

<template>
  <main id="main-content" tabindex="-1" class="work-index page-shell">
    <header class="work-index-heading">
      <p class="section-eyebrow font-mono">{{ t('projects.eyebrow') }} / 2026</p>
      <div class="work-index-title">
        <h1 class="display-heading">{{ t('projects.title') }}<span>.</span></h1>
        <p class="editorial-note">{{ summaryLine }}</p>
      </div>
    </header>

    <!-- Quick Section Jump Bar -->
    <nav class="work-filters" :aria-label="t('projects.jumpNavLabel')">
      <a
        href="#product-ui"
        class="motion-press work-jump-link"
        :aria-current="activeSection === 'product-ui' ? 'location' : undefined"
        :aria-label="t('projects.jumpProductFull', { count: productEntries.length })"
        data-cursor="action"
        @click="scrollToSection('product-ui', $event)"
      >
        <span>{{ t('projects.jumpProductShort') }}</span>
        <span class="font-mono"><AnimatedNumber :value="productEntries.length" /></span>
      </a>
      <a
        href="#brand-visual"
        class="motion-press work-jump-link"
        :aria-current="activeSection === 'brand-visual' ? 'location' : undefined"
        :aria-label="t('projects.jumpBrandFull', { count: brandEntries.length })"
        data-cursor="action"
        @click="scrollToSection('brand-visual', $event)"
      >
        <span>{{ t('projects.jumpBrandShort') }}</span>
        <span class="font-mono"><AnimatedNumber :value="brandEntries.length" /></span>
      </a>
    </nav>

    <p class="sr-only" role="status" aria-live="polite">{{ liveAnnouncement }}</p>

    <!-- SECTION 01: Product Design, Websites & Figma UI/UX -->
    <section id="product-ui" class="scroll-mt-36" aria-labelledby="product-ui-heading">
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-4 mb-6 border-b border-line">
        <div>
          <p class="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-accent m-0">
            {{ t('projects.productKicker') }}
          </p>
          <h2 id="product-ui-heading" class="mt-1 text-[clamp(24px,3vw,34px)] font-extrabold tracking-[-0.03em] text-ink m-0">
            {{ t('projects.productTitle') }}
          </h2>
        </div>

        <div class="flex flex-wrap items-center gap-3">
          <div
            ref="sortTabsRef"
            class="relative inline-flex items-center p-1 rounded-xl border border-line bg-surface"
            role="group"
            :aria-label="t('projects.sortGroupLabel')"
          >
            <span
              class="sliding-indicator sort-sliding-pill"
              :style="sortIndicatorStyle"
              aria-hidden="true"
            ></span>
            <button
              v-for="opt in sortOptions"
              :key="opt.id"
              type="button"
              data-tab-item
              :aria-pressed="sortMode === opt.id"
              class="sort-tab-btn motion-press"
              data-cursor="action"
              @click="setSort(opt.id)"
            >
              {{ opt.label }}
            </button>
          </div>

          <button
            v-if="hiddenIds.length > 0"
            type="button"
            class="motion-press inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-lg border border-line bg-surface text-[12px] font-semibold text-ink hover:bg-ink hover:text-paper cursor-pointer"
            @click="restoreAllHidden"
          >
            <RotateCcw class="w-3.5 h-3.5" :stroke-width="2" />
            <span>{{ t('projects.restoreBtn', { count: hiddenIds.length }) }}</span>
          </button>

          <span class="font-mono text-[11px] text-muted">
            {{ showingCountLabel }}
          </span>
        </div>
      </div>

      <div
        v-if="productEntries.length === 0"
        class="rounded-2xl border border-line bg-surface p-8 text-center space-y-3"
      >
        <p class="text-[18px] font-bold text-ink m-0">{{ t('projects.emptyHiddenTitle') }}</p>
        <p class="text-[14px] text-muted m-0">{{ t('projects.emptyHiddenBody') }}</p>
        <button
          type="button"
          class="motion-press inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-ink text-paper text-[13px] font-bold cursor-pointer"
          @click="restoreAllHidden"
        >
          <RotateCcw class="w-4 h-4" :stroke-width="2" />
          <span>{{ t('projects.restoreAll') }}</span>
        </button>
      </div>

      <TransitionGroup
        v-else
        name="flip-sort"
        tag="div"
        id="selected-work"
        class="work-grid relative"
      >
        <div
          v-for="(entry, index) in visibleProducts"
          :key="entry.id"
          :draggable="canReorder ? 'true' : 'false'"
          class="draggable-card-shell group/drag"
          :class="{
            'is-dragging': draggingId === entry.id,
            'is-drag-over': dragOverId === entry.id,
          }"
          @dragstart="onDragStart(entry.id, $event)"
          @dragover="onDragOver(entry.id, $event)"
          @dragleave="dragOverId === entry.id && (dragOverId = null)"
          @drop="onDrop(entry.id, $event)"
          @dragend="onDragEnd"
        >
          <div v-if="canReorder" class="card-motion-controls">
            <span
              class="card-drag-handle"
              :title="t('projects.dragHint')"
              aria-hidden="true"
            >
              <GripVertical class="w-3.5 h-3.5" :stroke-width="2.2" />
            </span>
            <button
              type="button"
              class="card-hide-btn motion-press"
              :aria-label="t('projects.hideCardAria', { name: entry.project.name })"
              :title="t('projects.hideCardTitle')"
              @click.stop.prevent="hideProject(entry.id)"
            >
              <EyeOff class="w-3.5 h-3.5" :stroke-width="2" />
            </button>
          </div>

          <ProjectCard
            :project="entry.project"
            :archive="false"
            :eager="index < 2"
            @open="onOpenProjectCard"
          />
        </div>
      </TransitionGroup>

      <div v-if="remainingProductCount > 0" class="mt-8 flex justify-center">
        <button
          type="button"
          data-cursor="action"
          :aria-expanded="showAllProducts"
          class="motion-press inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-xl border border-ink bg-surface text-ink font-bold text-[14px] hover:bg-ink hover:text-paper cursor-pointer"
          @click="toggleShowAll"
        >
          <span class="icon-morph-wrap w-4 h-4">
            <Transition name="icon-morph" mode="out-in">
              <ChevronUp v-if="showAllProducts" key="up" class="w-4 h-4" :stroke-width="2.2" />
              <Plus v-else key="plus" class="w-4 h-4" :stroke-width="2.2" />
            </Transition>
          </span>
          <span>{{ loadMoreLabel }}</span>
        </button>
      </div>
    </section>

    <!-- SECTION 02: Brand Identity, Packaging & Graphic Design -->
    <section id="brand-visual" class="mt-16 sm:mt-20 pt-10 border-t border-line scroll-mt-36" aria-labelledby="brand-visual-heading">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 mb-6 border-b border-line">
        <div>
          <p class="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-accent m-0">
            {{ t('projects.brandKicker') }}
          </p>
          <h2 id="brand-visual-heading" class="mt-1 text-[clamp(24px,3vw,34px)] font-extrabold tracking-[-0.03em] text-ink m-0">
            {{ t('projects.brandTitle') }}
          </h2>
        </div>
        <span class="font-mono text-[11px] text-muted">
          {{ collectionsCountLabel }}
        </span>
      </div>

      <div class="brand-grid">
        <ProjectCard
          v-for="entry in brandEntries"
          :key="entry.project.id"
          :project="entry.project"
          :archive="true"
          @open="onOpenProjectCard"
        />
      </div>
    </section>

    <div class="work-bottom-note">
      <span>{{ t('projects.bottomNote') }}</span>
      <a href="mailto:marwanelgammal0@gmail.com" class="text-link min-h-[44px]" data-cursor="action">
        <span>{{ t('projects.bottomCta') }}</span>
        <ArrowUpRight class="w-4 h-4 rtl-flip" :stroke-width="2" />
      </a>
    </div>

    <UndoToast
      :open="undoOpen"
      :message="undoMessage"
      :toast-key="undoKey"
      @undo="handleUndo"
      @dismiss="dismissUndo"
    />
  </main>
</template>

<style scoped>
.work-jump-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 0 14px;
  border-radius: 999px;
  border: 1px solid var(--line, #E4E4E0);
  background: var(--surface, #FFFFFF);
  color: var(--ink, #111214);
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.work-jump-link[aria-current="location"] {
  background: var(--ink, #111214);
  color: var(--paper, #F6F6F4);
  border-color: var(--ink, #111214);
}

.work-jump-link .font-mono {
  font-size: 11px;
  opacity: 0.72;
}

.sort-sliding-pill {
  border-radius: 9px;
  background: var(--ink, #111214);
  z-index: 0;
}

.sort-tab-btn {
  position: relative;
  z-index: 1;
  min-height: 40px;
  padding: 8px 13px;
  border-radius: 9px;
  border: 0;
  background: transparent;
  font-size: 12px;
  font-weight: 700;
  color: var(--muted, #5C6069);
  cursor: pointer;
  transition: color 0.2s ease;
}

.sort-tab-btn[aria-pressed="true"] {
  color: var(--paper, #F6F6F4);
}

.draggable-card-shell {
  position: relative;
  min-width: 0;
  border-radius: 18px;
  transition: transform 0.24s var(--spring-smooth), opacity 0.2s ease, box-shadow 0.24s ease;
}

.draggable-card-shell.is-dragging {
  opacity: 0.42;
  transform: scale(0.97);
}

.draggable-card-shell.is-drag-over {
  outline: 2px dashed var(--accent, #1C3D5A);
  outline-offset: 4px;
  transform: scale(1.01);
}

.card-motion-controls {
  position: absolute;
  top: 12px;
  inset-inline-end: 12px;
  z-index: 10;
  display: flex;
  align-items: center;
  gap: 6px;
  opacity: 0;
  transform: translateY(-4px);
  transition: opacity 0.2s ease, transform 0.24s var(--spring-smooth);
}

.draggable-card-shell:hover .card-motion-controls,
.draggable-card-shell:focus-within .card-motion-controls {
  opacity: 1;
  transform: translateY(0);
}

@media (hover: none), (pointer: coarse) {
  .card-motion-controls {
    display: none !important;
  }
}

.card-drag-handle,
.card-hide-btn {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: rgba(17, 18, 20, 0.78);
  color: #F6F6F4;
  border: 1px solid rgba(246, 246, 244, 0.18);
  backdrop-filter: blur(8px);
}

.card-drag-handle {
  cursor: grab;
}

.card-drag-handle:active {
  cursor: grabbing;
}

.card-hide-btn {
  cursor: pointer;
}

.card-hide-btn:hover {
  background: #111214;
}

.brand-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-auto-rows: 1fr;
  gap: 18px;
}

@media (min-width: 768px) {
  .brand-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px;
  }
}

@media (min-width: 1150px) {
  .brand-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.brand-grid :deep(.studio-cover-frame) {
  height: auto;
  aspect-ratio: 3 / 2;
}
</style>
