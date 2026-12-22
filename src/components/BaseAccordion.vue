<script setup>
import { ref } from 'vue'
import AppIcon from './AppIcon.vue'

const props = defineProps({
  title: { type: String, required: true },
  defaultOpen: { type: Boolean, default: true },
  icon: { type: String, default: '' }
})
const open = ref(props.defaultOpen)
</script>

<template>
  <section class="acc" :class="{ 'is-open': open }">
    <button type="button" class="acc__head" :aria-expanded="open" @click="open = !open">
      <span class="acc__title">
        <AppIcon v-if="icon" :name="icon" :size="20" class="acc__icon" />
        {{ title }}
      </span>
      <AppIcon name="chevron" :size="20" class="acc__chev" />
    </button>
    <div v-show="open" class="acc__body"><slot /></div>
  </section>
</template>

<style scoped>
.acc__head {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 0;
  background: none;
  border: 0;
  text-align: left;
  color: var(--color-text-primary);
}
.acc__title {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: var(--fs-h2-panel);
  font-weight: var(--fw-bold);
}
.acc__icon {
  color: var(--color-accent-text);
}
.acc__chev {
  color: var(--color-text-caption);
  transition: transform var(--transition), color var(--transition);
}
.acc__head:hover .acc__chev {
  color: var(--color-accent-text);
}
.is-open .acc__chev {
  transform: rotate(180deg);
}
.acc__body {
  margin-top: 20px;
}
</style>
