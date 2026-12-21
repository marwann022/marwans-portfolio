<script setup>
import { computed, ref, onMounted, onUnmounted } from 'vue';
import { useRoute } from 'vue-router';
import { ArrowUpRight, Plus, ChevronUp, GripVertical, EyeOff, RotateCcw } from 'lucide-vue-next';
import { projects, projectKeys } from '@/data/projects.js';
import { gallery } from '@/data/gallery.js';
import { getPresentation } from '@/data/projectPresentation.js';
import ProjectCard from '@/components/shared/ProjectCard.vue';
import AnimatedNumber from '@/components/ui/AnimatedNumber.vue';
import UndoToast from '@/components/ui/UndoToast.vue';
import { useSlidingIndicator } from '@/composables/useMotionPrimitives.js';

const route = useRoute();
const INITIAL_PRODUCT_COUNT = 4;
const showAllProducts = ref(false);

// 10 — Animated Sorting & 11 — Drag and Drop state
const sortMode = ref('featured'); // featured | newest | alpha | custom
const customOrder = ref([...projectKeys]);
const hiddenIds = ref([]);
const draggingId = ref(null);
const dragOverId = ref(null);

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
const sortOptions = [
  { id: 'featured', label: 'Featured' },
  { id: 'newest', label: 'Newest' },
  { id: 'alpha', label: 'A–Z' },
];
const { indicatorStyle: sortIndicatorStyle } = useSlidingIndicator(sortTabsRef, () => sortMode.value);

const productEntries = computed(() => {
  const base = projectKeys
    .filter((id) => !hiddenIds.value.includes(id))
    .map((id) => ({
      id,
      project: projects[id],
      category: getPresentation(id).category,
      archive: false,
    }));

  if (sortMode.value === 'custom') {
    const rank = new Map(customOrder.value.map((id, i) => [id, i]));
    return [...base].sort((a, b) => (rank.get(a.id) ?? 99) - (rank.get(b.id) ?? 99));
  }
  if (sortMode.value === 'newest') {
    return [...base].sort((a, b) => {
      const ya = parseInt(String(a.project.year || '0'), 10) || 0;
      const yb = parseInt(String(b.project.year || '0'), 10) || 0;
      return yb - ya || a.project.name.localeCompare(b.project.name);
    });
  }
  if (sortMode.value === 'alpha') {
    return [...base].sort((a, b) => a.project.name.localeCompare(b.project.name));
  }
  return base;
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

function setSort(mode) {
  sortMode.value = mode;
}

// 11 — Drag and Drop Reordering with FLIP + Undo
function onDragStart(id, event) {
  draggingId.value = id;
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', id);
  }
}

function onDragOver(id, event) {
  event.preventDefault();
  if (draggingId.value && draggingId.value !== id) {
    dragOverId.value = id;
  }
}

function onDrop(targetId, event) {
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
  showUndoToast(`Reordered "${movedName}"`, () => {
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

  showUndoToast(`Hid "${name}" from view`, () => {
    hiddenIds.value = prevHidden;
  });
}

function restoreAllHidden() {
  const prevHidden = [...hiddenIds.value];
  hiddenIds.value = [];
  showUndoToast('Restored all projects', () => {
    hiddenIds.value = prevHidden;
  });
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

onMounted(() => {
  if (route.query.type === 'visual' || route.hash === '#creative-archive' || route.hash === '#brand-visual') {
    window.setTimeout(() => scrollToSection('brand-visual'), 120);
  }
});

onUnmounted(() => {
  window.clearTimeout(undoTimer);
});
</script>

<template>
  <main class="work-index page-shell">
    <header class="work-index-heading">
      <p class="section-eyebrow font-mono">PROJECTS / {{ new Date().getFullYear() }}</p>
      <div class="work-index-title">
        <h1 class="display-heading">Selected Work<span>.</span></h1>
        <p class="editorial-note">
          <AnimatedNumber :value="productEntries.length" /> product &amp; web case studies · <AnimatedNumber :value="brandEntries.length" /> brand &amp; graphic systems
        </p>
      </div>
    </header>

    <!-- Quick Section Jump Bar -->
    <nav class="work-filters" aria-label="Jump to project category">
      <button
        type="button"
        class="motion-press"
        aria-pressed="true"
        data-cursor="action"
        @click="scrollToSection('product-ui')"
      >
        Product Design &amp; UI/UX
        <span class="font-mono"><AnimatedNumber :value="productEntries.length" /></span>
      </button>
      <button
        type="button"
        class="motion-press"
        aria-pressed="false"
        data-cursor="action"
        @click="scrollToSection('brand-visual')"
      >
        Brand Identity &amp; Graphic Design
        <span class="font-mono"><AnimatedNumber :value="brandEntries.length" /></span>
      </button>
    </nav>

    <!-- SECTION 01: Product Design, Websites & Figma UI/UX (4 initially + Load More + Sort + Drag & Drop + Undo) -->
    <section id="product-ui" class="scroll-mt-36" aria-labelledby="product-ui-heading">
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-4 mb-6 border-b border-line">
        <div>
          <p class="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-accent m-0">
            01 — PRODUCT DESIGN &amp; UI/UX
          </p>
          <h2 id="product-ui-heading" class="mt-1 text-[clamp(24px,3vw,34px)] font-extrabold tracking-[-0.03em] text-ink m-0">
            Websites, SaaS &amp; Figma Systems
          </h2>
        </div>

        <div class="flex flex-wrap items-center gap-3">
          <!-- 02 — Sliding Indicator + 10 — Animated Sorting -->
          <div
            ref="sortTabsRef"
            class="relative inline-flex items-center p-1 rounded-xl border border-line bg-surface"
            role="group"
            aria-label="Sort product projects"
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
            class="motion-press inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-line bg-surface text-[12px] font-semibold text-ink hover:bg-ink hover:text-paper cursor-pointer"
            @click="restoreAllHidden"
          >
            <RotateCcw class="w-3.5 h-3.5" :stroke-width="2" />
            <span>Restore ({{ hiddenIds.length }})</span>
          </button>

          <span class="font-mono text-[11px] text-muted">
            Showing <AnimatedNumber :value="visibleProducts.length" /> of <AnimatedNumber :value="productEntries.length" />
          </span>
        </div>
      </div>

      <!-- 10 — FLIP Animated Sorting + 11 — Drag & Drop Reorderable Grid -->
      <TransitionGroup
        name="flip-sort"
        tag="div"
        id="selected-work"
        class="work-grid relative"
      >
        <div
          v-for="(entry, index) in visibleProducts"
          :key="entry.id"
          draggable="true"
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
          <!-- Subtle Drag & Hide Utility Overlay (Desktop Hover / Focus) -->
          <div class="card-motion-controls">
            <span
              class="card-drag-handle"
              title="Drag to reorder"
              aria-hidden="true"
            >
              <GripVertical class="w-3.5 h-3.5" :stroke-width="2.2" />
            </span>
            <button
              type="button"
              class="card-hide-btn motion-press"
              :aria-label="`Hide ${entry.project.name} from list`"
              title="Hide card (Undo available)"
              @click.stop.prevent="hideProject(entry.id)"
            >
              <EyeOff class="w-3.5 h-3.5" :stroke-width="2" />
            </button>
          </div>

          <ProjectCard
            :project="entry.project"
            :archive="false"
            :eager="index < 2"
          />
        </div>
      </TransitionGroup>

      <div v-if="remainingProductCount > 0" class="mt-8 flex justify-center">
        <button
          type="button"
          data-cursor="action"
          :aria-expanded="showAllProducts"
          class="motion-press inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 py-3 rounded-xl border border-ink bg-surface text-ink font-bold text-[14px] hover:bg-ink hover:text-paper cursor-pointer"
          @click="showAllProducts = !showAllProducts"
        >
          <span class="icon-morph-wrap w-4 h-4">
            <Transition name="icon-morph" mode="out-in">
              <ChevronUp v-if="showAllProducts" key="up" class="w-4 h-4" :stroke-width="2.2" />
              <Plus v-else key="plus" class="w-4 h-4" :stroke-width="2.2" />
            </Transition>
          </span>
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
          <AnimatedNumber :value="brandEntries.length" /> Visual Collections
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

    <!-- 13 — Animated Undo Toast -->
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
.sort-sliding-pill {
  border-radius: 9px;
  background: var(--ink, #111214);
  z-index: 0;
}

.sort-tab-btn {
  position: relative;
  z-index: 1;
  padding: 6px 12px;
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
  right: 12px;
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

.card-drag-handle,
.card-hide-btn {
  width: 30px;
  height: 30px;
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
