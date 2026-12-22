<script setup>
import AppIcon from './AppIcon.vue'

defineProps({
  modelValue: { type: String, default: 'grid' }
})
const emit = defineEmits(['update:modelValue'])

const items = [
  { value: 'grid', label: 'Сетка карточек', icon: 'grid', tip: '' },
  { value: 'table', label: 'Таблица-список', icon: 'table', tip: 'Показать каталог компактным списком' }
]
</script>

<template>
  <div class="toggle" role="tablist" aria-label="Вид каталога">
    <button
      v-for="item in items"
      :key="item.value"
      type="button"
      role="tab"
      class="toggle__btn"
      :class="{ 'is-active': modelValue === item.value }"
      :aria-selected="modelValue === item.value"
      @click="emit('update:modelValue', item.value)"
    >
      <AppIcon :name="item.icon" :size="16" />
      <span class="toggle__label">{{ item.label }}</span>
      <span v-if="item.tip" class="toggle__tip" role="tooltip">{{ item.tip }}</span>
    </button>
  </div>
</template>

<style scoped>
.toggle {
  display: inline-flex;
  padding: 3px;
  gap: 2px;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
}
.toggle__btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 34px;
  padding: 0 12px;
  background: transparent;
  border: 0;
  border-radius: 8px;
  color: var(--color-text-muted);
  font-size: var(--fs-body-s);
  font-weight: var(--fw-medium);
  white-space: nowrap;
  transition: background var(--transition), color var(--transition);
}
.toggle__btn:hover {
  color: var(--color-text-primary);
  background: var(--color-surface);
}
.toggle__btn.is-active {
  background: var(--color-selected);
  color: var(--color-text-primary);
}
.toggle__tip {
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  z-index: 30;
  padding: 8px 12px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  box-shadow: var(--shadow-popover);
  color: var(--color-text);
  font-size: var(--fs-caption);
  opacity: 0;
  pointer-events: none;
  transform: translateY(-4px);
  transition: opacity var(--transition), transform var(--transition);
}
.toggle__btn:hover .toggle__tip,
.toggle__btn:focus-visible .toggle__tip {
  opacity: 1;
  transform: none;
}
@media (max-width: 767px) {
  .toggle {
    width: 100%;
  }
  .toggle__btn {
    flex: 1;
    justify-content: center;
    padding: 0 8px;
  }
  .toggle__tip {
    display: none;
  }
}
@media (max-width: 400px) {
  .toggle__label {
    font-size: var(--fs-caption);
  }
}
</style>
