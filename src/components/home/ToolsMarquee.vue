<script setup>
import { ref, computed } from 'vue';
import { Pause, Play } from 'lucide-vue-next';
import { useI18n } from '@/i18n/index.js';

const { t } = useI18n();
const paused = ref(false);

const designTools = computed(() => [
  { id: 'figma', name: 'Figma' },
  { id: 'photoshop', name: 'Adobe Photoshop' },
  { id: 'illustrator', name: 'Adobe Illustrator' },
  { id: 'canva', name: 'Canva' },
  { id: 'design-systems', name: t('tools.designSystems') },
  { id: 'prototyping', name: t('tools.prototyping') },
]);

const devTools = [
  { id: 'react', name: 'React' },
  { id: 'vue', name: 'Vue.js' },
  { id: 'typescript', name: 'TypeScript' },
  { id: 'javascript', name: 'JavaScript' },
  { id: 'tailwind', name: 'Tailwind CSS' },
  { id: 'html5', name: 'HTML5' },
  { id: 'css3', name: 'CSS3' },
  { id: 'nodejs', name: 'Node.js' },
  { id: 'mongodb', name: 'MongoDB' },
  { id: 'git', name: 'Git' },
  { id: 'github', name: 'GitHub' },
];
</script>

<template>
  <section class="tools-marquee-section" :aria-label="t('tools.sectionLabel')" data-reveal>
    <div class="page-shell mb-7 sm:mb-8 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-4 lg:gap-8 items-end">
      <div>
        <p class="section-kicker font-mono m-0">{{ t('tools.kicker') }}</p>
        <h2 class="mt-1.5 text-[clamp(24px,3.2vw,36px)] font-extrabold tracking-[-0.035em] leading-[1.12] text-ink m-0">
          {{ t('tools.title') }}
        </h2>
      </div>
      <div class="flex flex-col items-start gap-3">
        <p class="text-[15px] leading-[1.6] text-muted font-medium m-0">
          {{ t('tools.bioPrefix') }} <strong class="text-ink font-bold">{{ t('brandName') }}</strong> {{ t('tools.bioSuffix') }}
        </p>
        <button
          type="button"
          class="motion-press min-h-[44px] sm:min-h-[36px] px-3.5 py-1.5 rounded-lg border border-line bg-surface text-[12px] font-bold text-ink inline-flex items-center gap-2 hover:border-ink cursor-pointer"
          :aria-pressed="paused"
          @click="paused = !paused"
        >
          <Play v-if="paused" class="w-3.5 h-3.5" :stroke-width="2.2" />
          <Pause v-else class="w-3.5 h-3.5" :stroke-width="2.2" />
          <span>{{ paused ? t('tools.resumeMotion') : t('tools.pauseMotion') }}</span>
        </button>
      </div>
    </div>

    <div class="marquee-stack" :class="{ 'is-paused': paused }">
      <!-- Track 01: Design -->
      <div class="marquee-row">
        <div class="marquee-cat font-mono">
          <span class="text-accent font-bold" dir="ltr">01</span>
          <span>{{ t('tools.trackDesign') }}</span>
        </div>
        <div class="marquee-viewport" dir="ltr">
          <div class="marquee-track marquee-left">
            <div v-for="copy in 3" :key="`d-${copy}`" class="marquee-group" :aria-hidden="copy > 1">
              <div v-for="tool in designTools" :key="`d-${copy}-${tool.id}`" class="tool-chip">
                <span class="tool-icon" aria-hidden="true">
                  <svg v-if="tool.id === 'figma'" viewBox="0 0 38 57" class="w-4 h-5">
                    <path fill="#1abcfe" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z"/>
                    <path fill="#0acf83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z"/>
                    <path fill="#ff7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z"/>
                    <path fill="#f24e1e" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z"/>
                    <path fill="#a259ff" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z"/>
                  </svg>
                  <svg v-else-if="tool.id === 'photoshop'" viewBox="0 0 32 32" class="w-5 h-5">
                    <rect width="32" height="32" rx="6" fill="#001E36"/>
                    <text x="16" y="22" text-anchor="middle" fill="#31A8FF" font-family="system-ui,sans-serif" font-weight="800" font-size="16">Ps</text>
                  </svg>
                  <svg v-else-if="tool.id === 'illustrator'" viewBox="0 0 32 32" class="w-5 h-5">
                    <rect width="32" height="32" rx="6" fill="#330000"/>
                    <text x="16" y="22" text-anchor="middle" fill="#FF9A00" font-family="system-ui,sans-serif" font-weight="800" font-size="16">Ai</text>
                  </svg>
                  <svg v-else-if="tool.id === 'canva'" viewBox="0 0 32 32" class="w-5 h-5">
                    <defs>
                      <linearGradient id="canvaGrad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="#00C4CC"/>
                        <stop offset="100%" stop-color="#7D2AE8"/>
                      </linearGradient>
                    </defs>
                    <circle cx="16" cy="16" r="15" fill="url(#canvaGrad)"/>
                    <text x="16" y="21.5" text-anchor="middle" fill="#FFFFFF" font-family="Georgia,serif" font-weight="700" font-size="16">C</text>
                  </svg>
                  <svg v-else-if="tool.id === 'design-systems'" viewBox="0 0 24 24" fill="none" stroke="#1C3D5A" stroke-width="2" class="w-4 h-4">
                    <rect x="3" y="3" width="7" height="7" rx="1.5"/>
                    <rect x="14" y="3" width="7" height="7" rx="1.5"/>
                    <rect x="3" y="14" width="7" height="7" rx="1.5"/>
                    <circle cx="17.5" cy="17.5" r="3.5"/>
                  </svg>
                  <svg v-else viewBox="0 0 24 24" fill="none" stroke="#1C3D5A" stroke-width="2" class="w-4 h-4">
                    <rect x="3" y="4" width="8" height="16" rx="2"/>
                    <rect x="14" y="8" width="7" height="12" rx="2"/>
                    <path d="M11 10h3"/>
                  </svg>
                </span>
                <span>{{ tool.name }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Track 02: Development -->
      <div class="marquee-row">
        <div class="marquee-cat font-mono">
          <span class="text-accent font-bold" dir="ltr">02</span>
          <span>{{ t('tools.trackDev') }}</span>
        </div>
        <div class="marquee-viewport" dir="ltr">
          <div class="marquee-track marquee-right">
            <div v-for="copy in 2" :key="`v-${copy}`" class="marquee-group" :aria-hidden="copy > 1">
              <div v-for="tool in devTools" :key="`v-${copy}-${tool.id}`" class="tool-chip">
                <span class="tool-icon" aria-hidden="true">
                  <svg v-if="tool.id === 'react'" viewBox="0 0 32 32" class="w-5 h-5" fill="none">
                    <circle cx="16" cy="16" r="2.6" fill="#61DAFB"/>
                    <ellipse cx="16" cy="16" rx="13" ry="5" stroke="#61DAFB" stroke-width="1.6"/>
                    <ellipse cx="16" cy="16" rx="13" ry="5" stroke="#61DAFB" stroke-width="1.6" transform="rotate(60 16 16)"/>
                    <ellipse cx="16" cy="16" rx="13" ry="5" stroke="#61DAFB" stroke-width="1.6" transform="rotate(120 16 16)"/>
                  </svg>
                  <svg v-else-if="tool.id === 'vue'" viewBox="0 0 32 28" class="w-5 h-4">
                    <path fill="#41B883" d="M19.7 0L16 6.4 12.3 0H0l16 27.7L32 0z"/>
                    <path fill="#35495E" d="M19.7 0L16 6.4 12.3 0H6.4L16 16.6 25.6 0z"/>
                  </svg>
                  <svg v-else-if="tool.id === 'typescript'" viewBox="0 0 32 32" class="w-5 h-5">
                    <rect width="32" height="32" rx="5" fill="#3178C6"/>
                    <text x="17" y="24" text-anchor="middle" fill="#FFFFFF" font-family="system-ui,sans-serif" font-weight="800" font-size="14">TS</text>
                  </svg>
                  <svg v-else-if="tool.id === 'javascript'" viewBox="0 0 32 32" class="w-5 h-5">
                    <rect width="32" height="32" rx="5" fill="#F7DF1E"/>
                    <text x="18" y="24" text-anchor="middle" fill="#111214" font-family="system-ui,sans-serif" font-weight="900" font-size="14">JS</text>
                  </svg>
                  <svg v-else-if="tool.id === 'tailwind'" viewBox="0 0 32 20" class="w-5 h-4">
                    <path fill="#06B6D4" d="M16 0C11.7 0 9 2.1 8 6.4c1.6-2.1 3.5-2.9 5.6-2.4 1.2.3 2.1 1.2 3.1 2.2C18.3 7.8 20.1 9.6 24 9.6c4.3 0 7-2.1 8-6.4-1.6 2.1-3.5 2.9-5.6 2.4-1.2-.3-2.1-1.2-3.1-2.2C21.7 1.8 19.9 0 16 0zM8 9.6C3.7 9.6 1 11.7 0 16c1.6-2.1 3.5-2.9 5.6-2.4 1.2.3 2.1 1.2 3.1 2.2 1.6 1.6 3.4 3.4 7.3 3.4 4.3 0 7-2.1 8-6.4-1.6 2.1-3.5 2.9-5.6 2.4-1.2-.3-2.1-1.2-3.1-2.2C13.7 11.4 11.9 9.6 8 9.6z"/>
                  </svg>
                  <svg v-else-if="tool.id === 'html5'" viewBox="0 0 32 32" class="w-5 h-5">
                    <path fill="#E34F26" d="M4 2l2.2 24.7L16 30l9.8-3.3L28 2H4z"/>
                    <path fill="#FFFFFF" d="M16 23.5l-5.8-1.6-.4-4.4h3l.2 2.2 3 .8 3-.8.3-3.5H9.5l-.8-8.9h14.6l-.3 3H12l.3 3h10.4l-.8 8.6-5.9 1.6z"/>
                  </svg>
                  <svg v-else-if="tool.id === 'css3'" viewBox="0 0 32 32" class="w-5 h-5">
                    <path fill="#1572B6" d="M4 2l2.2 24.7L16 30l9.8-3.3L28 2H4z"/>
                    <path fill="#FFFFFF" d="M16 23.5l-5.8-1.6-.4-4.4h3l.2 2.2 3 .8 3-.8.3-3.5H10l-.3-3h9.8l.3-3H9.2l-.3-3h14.2l-1.2 14.7-5.9 1.6z"/>
                  </svg>
                  <svg v-else-if="tool.id === 'nodejs'" viewBox="0 0 32 32" class="w-5 h-5">
                    <path fill="#339933" d="M16 2L3.5 9.2v13.6L16 30l12.5-7.2V9.2L16 2z"/>
                    <text x="16" y="20.5" text-anchor="middle" fill="#FFFFFF" font-family="system-ui,sans-serif" font-weight="800" font-size="11">JS</text>
                  </svg>
                  <svg v-else-if="tool.id === 'mongodb'" viewBox="0 0 32 32" class="w-5 h-5">
                    <path fill="#47A248" d="M16.5 2c-1 2.2-6.5 7.4-6.5 14.5 0 5.3 3.4 9.2 6 10.6V30h1.4v-2.9c2.6-1.4 6-5.3 6-10.6C23.4 9.4 17.5 4.2 16.5 2z"/>
                    <path fill="#B8E0B9" d="M16.5 4.5v22.2c2.2-1.3 5-4.7 5-9.7 0-5.4-3.7-9.8-5-12.5z"/>
                  </svg>
                  <svg v-else-if="tool.id === 'git'" viewBox="0 0 32 32" class="w-5 h-5">
                    <rect x="4" y="4" width="24" height="24" rx="5" transform="rotate(45 16 16)" fill="#F05032"/>
                    <circle cx="16" cy="11" r="2.2" fill="#FFF"/>
                    <circle cx="16" cy="21" r="2.2" fill="#FFF"/>
                    <circle cx="21" cy="16" r="2.2" fill="#FFF"/>
                    <path stroke="#FFF" stroke-width="2" d="M16 11v10M16 12l5 4"/>
                  </svg>
                  <svg v-else viewBox="0 0 24 24" fill="#111214" class="w-5 h-5">
                    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.11 3.06.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.26 5.67.42.36.79 1.07.79 2.16v3.2c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/>
                  </svg>
                </span>
                <span>{{ tool.name }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.tools-marquee-section {
  padding: 2rem 0 3.5rem;
}

.marquee-stack {
  border-top: 1px solid #E2E3DF;
  border-bottom: 1px solid #E2E3DF;
  background: #FFFFFF;
}

.marquee-row {
  display: grid;
  grid-template-columns: 170px 1fr;
  align-items: center;
  border-bottom: 1px solid #E2E3DF;
}

.marquee-row:last-child {
  border-bottom: none;
}

.marquee-cat {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding-block: 1.15rem;
  padding-inline-start: 1.75rem;
  padding-inline-end: 1.25rem;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #111214;
  border-inline-end: 1px solid #E2E3DF;
  background: #F6F6F4;
  height: 100%;
}

.marquee-viewport {
  position: relative;
  overflow: hidden;
  padding: 0.9rem 0;
  mask-image: linear-gradient(90deg, transparent 0%, #000 6%, #000 94%, transparent 100%);
  -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 6%, #000 94%, transparent 100%);
}

.marquee-stack.is-paused .marquee-viewport {
  overflow-x: auto;
  mask-image: none;
  -webkit-mask-image: none;
  padding-inline: 1rem;
}

.marquee-stack.is-paused .marquee-track {
  animation: none !important;
  transform: none !important;
}

.marquee-stack.is-paused .marquee-group:not(:first-child) {
  display: none;
}

.marquee-track {
  display: flex;
  width: max-content;
  will-change: transform;
}

.marquee-left {
  animation: marquee-scroll-left 32s linear infinite;
}

.marquee-right {
  animation: marquee-scroll-right 36s linear infinite;
}

@media (hover: hover) and (pointer: fine) {
  .marquee-row:hover .marquee-track {
    animation-play-state: paused;
  }

  .tool-chip:hover {
    border-color: #111214;
    background: #FFFFFF;
    transform: translateY(-1px);
  }
}

.marquee-group {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding-right: 0.75rem;
}

.tool-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.6rem 1rem;
  border-radius: 10px;
  border: 1px solid #E2E3DF;
  background: #F6F6F4;
  color: #111214;
  font-size: 13.5px;
  font-weight: 700;
  letter-spacing: -0.01em;
  white-space: nowrap;
  transition: border-color 180ms ease, background-color 180ms ease, transform 180ms ease;
}

.tool-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

@keyframes marquee-scroll-left {
  0% { transform: translate3d(0, 0, 0); }
  100% { transform: translate3d(-33.3333%, 0, 0); }
}

@keyframes marquee-scroll-right {
  0% { transform: translate3d(-50%, 0, 0); }
  100% { transform: translate3d(0, 0, 0); }
}

@media (max-width: 640px) {
  .marquee-row {
    grid-template-columns: 1fr;
  }
  .marquee-cat {
    border-inline-end: none;
    border-bottom: 1px solid #E2E3DF;
    padding: 0.75rem 1.25rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .marquee-viewport {
    overflow: visible;
    mask-image: none;
    -webkit-mask-image: none;
  }
  .marquee-track {
    animation: none;
    width: auto;
    flex-wrap: wrap;
    padding: 0 1rem;
  }
  .marquee-group {
    flex-wrap: wrap;
    padding-right: 0;
  }
  .marquee-group:not(:first-child) {
    display: none;
  }
}
</style>
