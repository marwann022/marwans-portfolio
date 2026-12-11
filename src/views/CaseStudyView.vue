<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { getStudy, nextStudy, prevStudy } from '@/data/caseStudies.js';
import { pushWithTransition, prefetchImage } from '@/lib/navigate.js';
import { shot } from '@/lib/images.js';
import CaseStudyHero from '@/components/case-study/CaseStudyHero.vue';
import CaseStudyBody from '@/components/case-study/CaseStudyBody.vue';
import NextCaseStudy from '@/components/case-study/NextCaseStudy.vue';
import NextProjectRail from '@/components/case-study/NextProjectRail.vue';
import ImageLightboxModal from '@/components/shared/ImageLightboxModal.vue';
import NotFoundView from '@/views/NotFoundView.vue';

const props = defineProps({ slug: { type: String, required: true } });
const router = useRouter();
const study = computed(() => getStudy(props.slug));

const previewIndex = ref(0);
const previewOpen = ref(false);
const activeImage = computed(() => study.value?.screens[previewIndex.value]);
const activeSection = ref('short-version');

function openPreview(index) {
  previewIndex.value = index;
  previewOpen.value = true;
}

function go(direction) {
  if (!study.value || previewOpen.value) return;
  const target = direction > 0 ? nextStudy(study.value.id) : prevStudy(study.value.id);
  pushWithTransition(router, `/work/${target.id}`);
}

function onKeydown(event) {
  if (previewOpen.value) return;
  const tag = event.target?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || event.target?.isContentEditable) return;
  if (event.key === 'ArrowRight') { event.preventDefault(); go(1); }
  if (event.key === 'ArrowLeft') { event.preventDefault(); go(-1); }
}

let touchStart = null;
function onTouchStart(event) {
  const touch = event.changedTouches[0];
  touchStart = { x: touch.clientX, y: touch.clientY };
}
function onTouchEnd(event) {
  if (!touchStart || previewOpen.value) return;
  const touch = event.changedTouches[0];
  const dx = touch.clientX - touchStart.x;
  const dy = touch.clientY - touchStart.y;
  touchStart = null;
  if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
  go(dx < 0 ? 1 : -1);
}

let sectionObserver;
onMounted(() => {
  window.addEventListener('keydown', onKeydown);
  window.addEventListener('touchstart', onTouchStart, { passive: true });
  window.addEventListener('touchend', onTouchEnd, { passive: true });

  if (study.value) prefetchImage(shot(nextStudy(study.value.id).cover, { sizes: '45vw' }).src);

  const sections = ['short-version', 'context', 'decisions', 'craft', 'result']
    .map(id => document.getElementById(id))
    .filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    sectionObserver = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (visible) activeSection.value = visible.target.id;
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(section => sectionObserver.observe(section));
  }
});

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown);
  window.removeEventListener('touchstart', onTouchStart);
  window.removeEventListener('touchend', onTouchEnd);
  sectionObserver?.disconnect();
});
</script>

<template>
  <main v-if="study" class="case-page">
    <CaseStudyHero :study="study" @preview="openPreview" />

    <section id="short-version" class="case-section shell">
      <div class="doc-grid">
        <h2 class="h3 doc-rail case-section__label">The short version</h2>
        <dl class="doc-body short-version">
          <div v-for="[label, text] in study.shortVersion" :key="label">
            <dt>{{ label }}</dt>
            <dd>{{ text }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <nav class="case-nav shell" aria-label="On this page">
      <a href="#context" :aria-current="activeSection === 'context' ? 'location' : undefined">Context</a>
      <a href="#decisions" :aria-current="activeSection === 'decisions' ? 'location' : undefined">Decisions</a>
      <a href="#craft" :aria-current="activeSection === 'craft' ? 'location' : undefined">Craft</a>
      <a href="#result" :aria-current="activeSection === 'result' ? 'location' : undefined">Result</a>
    </nav>

    <details class="case-nav__mobile">
      <summary>On this page</summary>
      <ul>
        <li><a href="#context">Context</a></li>
        <li><a href="#decisions">Decisions</a></li>
        <li><a href="#craft">Craft</a></li>
        <li><a href="#result">Result</a></li>
      </ul>
    </details>

    <CaseStudyBody :study="study" @preview="openPreview" />


    <NextCaseStudy :study="study" />
    <NextProjectRail :study="study" />

    <ImageLightboxModal
      :is-open="previewOpen"
      :src="activeImage?.image || ''"
      :caption="activeImage?.caption || ''"
      :counter-text="`${previewIndex + 1} / ${study.screens.length}`"
      :has-prev="previewIndex > 0"
      :has-next="previewIndex < study.screens.length - 1"
      @prev="previewIndex--"
      @next="previewIndex++"
      @close="previewOpen = false"
    />
  </main>
  <NotFoundView v-else />
</template>
