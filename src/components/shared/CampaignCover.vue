<script setup>
defineProps({ panels: { type: Array, required: true }, label: String, eager: Boolean });
</script>

<template>
  <div class="campaign-cover" role="img" :aria-label="label" dir="ltr">
    <img v-for="src in panels" :key="src" :src="src" alt="" :loading="eager ? 'eager' : 'lazy'" decoding="async" />
  </div>
</template>

<style scoped>
.campaign-cover {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  background: #e4ebf4;
  gap: 2.5%;
  padding-block: 4%;
}
.campaign-cover img {
  width: 28%;
  height: auto;
  max-height: 100%;
  object-fit: contain;
  border-radius: 3%;
  box-shadow: 0 4px 12px #253c5f20;
}
</style>
