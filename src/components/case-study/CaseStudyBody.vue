<script setup>
import { computed, ref } from 'vue';
import Shot from '@/components/shared/Shot.vue';

const props = defineProps({ study: { type: Object, required: true } });
defineEmits(['preview']);

const selected = ref(0);
const current = computed(() => props.study.screens[selected.value]);
const highlights = computed(() => props.study.screens.slice(1, 3).map((screen, index) => ({ ...screen, index: index + 1 })));
</script>

<template>
  <div class="shell">
    <section id="context" class="case-section">
      <div class="doc-grid">
        <h2 class="h3 doc-rail case-section__label">Context</h2>
        <div class="doc-body context-body">
          <p v-for="(paragraph, index) in study.context" :key="index">{{ paragraph }}</p>
        </div>
      </div>
    </section>

    <section id="decisions" class="case-section">
      <div class="doc-grid">
        <h2 class="h3 doc-rail case-section__label">Decisions</h2>
        <div class="doc-body decisions">
          <article v-for="(decision, index) in study.decisions" :key="decision.what" class="decision">
            <span class="decision__index" aria-hidden="true">0{{ index + 1 }}</span>
            <div>
              <h3 class="decision__what">{{ decision.what }}</h3>
              <p class="decision__why"><b>Why.</b> {{ decision.why }}</p>
              <p class="decision__gave"><b>What it cost.</b> {{ decision.gave }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <div id="craft-sentinel" aria-hidden="true"></div>

    <section id="craft" class="case-section">
      <div class="doc-grid">
        <h2 class="h3 doc-rail case-section__label">Craft</h2>
        <div class="doc-body craft">
          <div class="craft__tabs" role="group" aria-label="Screens">
            <button
              v-for="(screen, index) in study.screens"
              :key="screen.id"
              type="button"
              :aria-pressed="selected === index"
              @click="selected = index"
            >
              {{ screen.label }}
            </button>
          </div>
          <div class="craft__stage">
            <button
              type="button"
              class="craft__open"
              :aria-label="`Open ${current.label} at full size`"
              aria-haspopup="dialog"
              @click="$emit('preview', selected)"
            >
              <Shot
                :image="current.image"
                :alt="`${study.name}: ${current.label}`"
                sizes="(max-width: 767px) 92vw, 74vw"
                :contain="false"
              />
            </button>
            <div class="craft__caption">
              <p>{{ current.caption }}</p>
              <span class="craft__count">{{ selected + 1 }} / {{ study.screens.length }}</span>
            </div>
          </div>
          <div class="craft__highlights">
            <figure v-for="screen in highlights" :key="screen.id">
              <button
                type="button"
                :aria-label="`Open ${screen.label} at full size`"
                aria-haspopup="dialog"
                @click="$emit('preview', screen.index)"
              >
                <Shot :image="screen.image" :alt="`${study.name}: ${screen.label}`" sizes="(max-width: 767px) 92vw, 36vw" />
              </button>
              <figcaption>
                <strong>{{ screen.label }}</strong>
                {{ screen.caption }}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>

    <section id="result" class="case-section">
      <div class="doc-grid">
        <h2 class="h3 doc-rail case-section__label">Result</h2>
        <dl class="doc-body result">
          <div>
            <dt>What shipped</dt>
            <dd>{{ study.result.shipped }}</dd>
          </div>
          <div>
            <dt>What changed</dt>
            <dd>{{ study.result.changed }}</dd>
          </div>
          <div>
            <dt>What I would measure next</dt>
            <dd>{{ study.result.next }}</dd>
          </div>
        </dl>
      </div>
    </section>
  </div>
</template>

<style scoped>
.craft__open { display: block; width: 100%; padding: 0; border: 0; background: none; cursor: zoom-in; }
</style>
