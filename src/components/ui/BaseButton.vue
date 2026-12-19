<script setup>
import { computed } from 'vue';
import { RouterLink } from 'vue-router';

const props = defineProps({
  to: { type: [String, Object], default: null },
  href: { type: String, default: null },
  variant: { type: String, default: 'primary' }, // primary | secondary | ghost
  size: { type: String, default: 'md' },         // sm | md | lg
  download: { type: [String, Boolean], default: undefined },
  target: { type: String, default: undefined },
  rel: { type: String, default: undefined },
  type: { type: String, default: 'button' }
});

const tag = computed(() => {
  if (props.to) return RouterLink;
  if (props.href) return 'a';
  return 'button';
});
</script>

<template>
  <component
    :is="tag"
    :to="to || undefined"
    :href="href || undefined"
    :download="download"
    :target="target"
    :rel="rel"
    :type="!to && !href ? type : undefined"
    :class="['ui-btn', `ui-btn--${variant}`, `ui-btn--${size}`]"
    data-cursor="action"
  >
    <slot />
  </component>
</template>
