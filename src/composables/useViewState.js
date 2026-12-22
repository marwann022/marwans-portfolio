import { reactive } from 'vue';
import { projectKeys } from '@/data/projects.js';

const STORAGE_KEY = 'marwan_portfolio_index_state_v1';

function readSessionState() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeSessionState(payload) {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Storage blocked — in-memory state still works cleanly.
  }
}

const restored = readSessionState();

export const projectsViewState = reactive({
  sortMode: restored?.sortMode || 'featured',
  showAllProducts: Boolean(restored?.showAllProducts),
  customOrder: Array.isArray(restored?.customOrder) && restored.customOrder.length
    ? restored.customOrder
    : [...projectKeys],
  hiddenIds: Array.isArray(restored?.hiddenIds) ? restored.hiddenIds : [],
  activeCollection: restored?.activeCollection || 'product-ui',
  lastOpenedId: restored?.lastOpenedId || null,
  lastOpenedType: restored?.lastOpenedType || null, // 'product' | 'archive'
  cameFromProjects: false,
  pendingRestore: false,
});

export function persistProjectsState() {
  writeSessionState({
    sortMode: projectsViewState.sortMode,
    showAllProducts: projectsViewState.showAllProducts,
    customOrder: projectsViewState.customOrder,
    hiddenIds: projectsViewState.hiddenIds,
    activeCollection: projectsViewState.activeCollection,
    lastOpenedId: projectsViewState.lastOpenedId,
    lastOpenedType: projectsViewState.lastOpenedType,
  });
}

export const persistProjectsViewState = persistProjectsState;

export function markOpenedFromProjects(id, type = 'product') {
  projectsViewState.lastOpenedId = id;
  projectsViewState.lastOpenedType = type;
  projectsViewState.cameFromProjects = true;
  projectsViewState.pendingRestore = true;
  persistProjectsState();
}

export function clearPendingRestore() {
  projectsViewState.pendingRestore = false;
}

export function consumeReturnToProjects() {
  if (!projectsViewState.pendingRestore || !projectsViewState.lastOpenedId) {
    return null;
  }
  const id = projectsViewState.lastOpenedId;
  projectsViewState.pendingRestore = false;
  return id;
}

// Per-slug UI states preserved across locale switches and lightbox round-trips
export const caseStudyState = reactive({
  screenIndexBySlug: {},
});

export function getCaseStudyScreenIndex(slug) {
  return caseStudyState.screenIndexBySlug[slug] ?? 0;
}

export function setCaseStudyScreenIndex(slug, index) {
  caseStudyState.screenIndexBySlug[slug] = index;
}

export const archiveViewState = reactive({
  groupBySlug: {},
  expandedBySlug: {},
  selectedIndexBySlug: {},
});

export const aboutAccordionState = reactive({
  expandedId: null,
});

// Contact draft: strictly in-memory only (never persisted to URLs or browser storage)
export const contactDraftState = reactive({
  selectedIntentId: 'role',
  selectedTimeline: '',
  senderName: '',
  senderOrg: '',
  note: '',
});

// Track whether any form field or modal is focused to keep BackToTop out of collisions
export const uiOverlayState = reactive({
  inputFocused: false,
  modalOpen: false,
});
