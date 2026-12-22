<script setup>
import AppIcon from './AppIcon.vue'

defineProps({
  value: { type: Number, required: true },
  size: { type: String, default: 'md' }, // sm | md
  light: { type: Boolean, default: false }
})
</script>

<template>
  <span class="rating" :class="[`rating--${size}`, { 'rating--light': light }]">
    <AppIcon name="star" :size="size === 'sm' ? 11 : 13" />
    {{ value }}/10
  </span>
</template>

<style scoped>
.rating {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 28px;
  padding: 0 10px;
  background: var(--color-primary);
  border-radius: 8px;
  color: var(--color-on-accent);
  font-size: var(--fs-body-s);
  font-weight: var(--fw-bold);
  white-space: nowrap;
}
.rating--sm {
  height: 22px;
  padding: 0 7px;
  font-size: var(--fs-tag);
  border-radius: 6px;
}
.rating--light {
  background: var(--color-primary-hover);
}
</style>
