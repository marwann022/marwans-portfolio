<script setup>
import { computed, ref } from 'vue';
import { RouterLink } from 'vue-router';
import { useMagnetic } from '@/composables/useMotionPrimitives.js';

const props = defineProps({
  to: { type: [String, Object], default: null },
  href: { type: String, default: null },
  variant: { type: String, default: 'primary' }, // primary | secondary | ghost
  size: { type: String, default: 'md' },         // sm | md | lg
  download: { type: [String, Boolean], default: undefined },
  target: { type: String, default: undefined },
  rel: { type: String, default: undefined },
  type: { type: String, default: 'button' },
  magnetic: { type: Boolean, default: true }
});

const btnRef = ref(null);
const { onPointerMove, onPointerLeave } = useMagnetic(btnRef, { strength: 0.2, maxOffset: 7 });

const tag = computed(() => {
  if (props.to) return RouterLink;
  if (props.href) return 'a';
  return 'button';
});
</script>

<template>
  <component
    :is="tag"
    ref="btnRef"
    :to="to || undefined"
    :href="href || undefined"
    :download="download"
    :target="target"
    :rel="rel"
    :type="!to && !href ? type : undefined"
    :class="['ui-btn', `ui-btn--${variant}`, `ui-btn--${size}`]"
    data-cursor="action"
    @pointermove="magnetic ? onPointerMove($event) : undefined"
    @pointerleave="magnetic ? onPointerLeave() : undefined"
  >
    <slot />
  </component>
</template>
