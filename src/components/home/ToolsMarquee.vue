<script setup>
import {
  Figma,
  Layers,
  PenTool,
  LayoutGrid,
  Component,
  Smartphone,
  Image as ImageIcon,
  Shapes,
  Sparkles,
  Code2,
  FileCode2,
  Braces,
  Wind,
  Server,
  Database,
  Webhook,
  GitBranch,
  Terminal,
} from 'lucide-vue-next';

const designTools = [
  { name: 'Figma', icon: Figma },
  { name: 'Design Systems', icon: Component },
  { name: 'Wireframing', icon: LayoutGrid },
  { name: 'Prototyping', icon: Layers },
  { name: 'Responsive UI', icon: Smartphone },
  { name: 'Adobe Illustrator', icon: PenTool },
  { name: 'Adobe Photoshop', icon: ImageIcon },
  { name: 'Canva', icon: Shapes },
  { name: 'Developer Handoff', icon: Sparkles },
];

const devTools = [
  { name: 'Vue 3', icon: Code2 },
  { name: 'TypeScript', icon: FileCode2 },
  { name: 'JavaScript (ES6+)', icon: Braces },
  { name: 'Tailwind CSS', icon: Wind },
  { name: 'HTML5 & CSS3', icon: Terminal },
  { name: 'Node.js', icon: Server },
  { name: 'MongoDB', icon: Database },
  { name: 'REST APIs', icon: Webhook },
  { name: 'Git & GitHub', icon: GitBranch },
];
</script>

<template>
  <section class="tools-marquee-section" aria-label="Tools and technical stack" data-reveal>
    <div class="page-shell mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <p class="section-kicker font-mono m-0">TOOLKIT &amp; STACK</p>
        <h2 class="mt-1.5 text-[clamp(24px,3vw,34px)] font-extrabold tracking-[-0.03em] text-ink m-0">
          Design &amp; Development
        </h2>
      </div>
      <span class="font-mono text-[11px] uppercase tracking-wider text-muted">
        02 Categories · Hover to pause
      </span>
    </div>

    <div class="marquee-stack">
      <!-- Track 01: Design -->
      <div class="marquee-row">
        <div class="marquee-cat font-mono">
          <span class="text-accent font-bold">01</span>
          <span>Design</span>
        </div>
        <div class="marquee-viewport">
          <div class="marquee-track marquee-left">
            <div v-for="copy in 2" :key="`d-${copy}`" class="marquee-group" :aria-hidden="copy === 2">
              <div v-for="tool in designTools" :key="`d-${copy}-${tool.name}`" class="tool-chip">
                <component :is="tool.icon" class="w-4 h-4 text-accent shrink-0" :stroke-width="1.9" />
                <span>{{ tool.name }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Track 02: Development -->
      <div class="marquee-row">
        <div class="marquee-cat font-mono">
          <span class="text-accent font-bold">02</span>
          <span>Development</span>
        </div>
        <div class="marquee-viewport">
          <div class="marquee-track marquee-right">
            <div v-for="copy in 2" :key="`v-${copy}`" class="marquee-group" :aria-hidden="copy === 2">
              <div v-for="tool in devTools" :key="`v-${copy}-${tool.name}`" class="tool-chip">
                <component :is="tool.icon" class="w-4 h-4 text-accent shrink-0" :stroke-width="1.9" />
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
  padding: 2.5rem 0 3.5rem;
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
  padding: 1.15rem 1.25rem 1.15rem 1.75rem;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #111214;
  border-right: 1px solid #E2E3DF;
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

.marquee-track {
  display: flex;
  width: max-content;
  will-change: transform;
}

.marquee-left {
  animation: marquee-scroll-left 34s linear infinite;
}

.marquee-right {
  animation: marquee-scroll-right 38s linear infinite;
}

.marquee-row:hover .marquee-track {
  animation-play-state: paused;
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
  gap: 0.55rem;
  padding: 0.55rem 0.95rem;
  border-radius: 10px;
  border: 1px solid #E2E3DF;
  background: #F6F6F4;
  color: #111214;
  font-size: 13.5px;
  font-weight: 600;
  letter-spacing: -0.01em;
  white-space: nowrap;
  transition: border-color 180ms ease, background-color 180ms ease, transform 180ms ease;
}

.tool-chip:hover {
  border-color: #111214;
  background: #FFFFFF;
  transform: translateY(-1px);
}

@keyframes marquee-scroll-left {
  0% {
    transform: translate3d(0, 0, 0);
  }
  100% {
    transform: translate3d(-50%, 0, 0);
  }
}

@keyframes marquee-scroll-right {
  0% {
    transform: translate3d(-50%, 0, 0);
  }
  100% {
    transform: translate3d(0, 0, 0);
  }
}

@media (max-width: 640px) {
  .marquee-row {
    grid-template-columns: 1fr;
  }
  .marquee-cat {
    border-right: none;
    border-bottom: 1px solid #E2E3DF;
    padding: 0.75rem 1.25rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .marquee-track {
    animation: none;
    flex-wrap: wrap;
    padding: 0 1rem;
  }
  .marquee-group:nth-child(2) {
    display: none;
  }
}
</style>
