<script setup>
import BaseModal from './BaseModal.vue'
import AppIcon from './AppIcon.vue'

defineProps({
  modelValue: { type: Boolean, default: false },
  links: { type: Array, default: () => [] }
})
const emit = defineEmits(['update:modelValue', 'copy'])

function open(url, close) {
  window.open(url, '_blank', 'noopener,noreferrer')
  close()
}
</script>

<template>
  <BaseModal
    :model-value="modelValue"
    title="Где посмотреть"
    width="720px"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <template #default="{ close }">
      <p class="picker__hint">Выберите источник для просмотра</p>
      <ul class="picker__list">
        <li v-for="link in links" :key="link.url" class="picker__row">
          <button type="button" class="picker__main" @click="open(link.url, close)">
            <span class="picker__icon"><AppIcon name="link" :size="18" /></span>
            <span class="picker__info">
              <span class="picker__label">{{ link.label }}</span>
              <span class="picker__url">{{ link.url }}</span>
            </span>
            <AppIcon name="external" :size="18" class="picker__ext" />
          </button>
          <button
            type="button"
            class="picker__copy"
            :aria-label="`Скопировать ссылку ${link.label}`"
            @click="emit('copy', link.url); close()"
          >
            Копировать
          </button>
        </li>
      </ul>
    </template>
  </BaseModal>
</template>

<style scoped>
.picker__hint {
  margin-bottom: 16px;
  color: var(--color-text-muted);
  font-size: var(--fs-body-s);
}
.picker__list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.picker__row {
  display: flex;
  gap: 8px;
}
.picker__main {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px;
  background: var(--color-input);
  border: 1px solid var(--color-input-border);
  border-radius: var(--radius-md);
  text-align: left;
  transition: background var(--transition), border-color var(--transition);
}
.picker__main:hover {
  background: var(--color-tint-bg);
  border-color: var(--color-tint-border);
}
.picker__icon {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: var(--radius-sm);
  background: var(--color-bg);
  color: var(--color-accent-text);
}
.picker__info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}
.picker__label {
  color: var(--color-text-primary);
  font-weight: var(--fw-semibold);
}
.picker__url {
  font-size: var(--fs-caption);
  color: var(--color-text-caption);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.picker__ext {
  color: var(--color-text-caption);
}
.picker__main:hover .picker__ext {
  color: var(--color-accent-text);
}
.picker__copy {
  padding: 0 16px;
  background: var(--color-input);
  border: 1px solid var(--color-input-border);
  border-radius: var(--radius-md);
  color: var(--color-text);
  font-size: var(--fs-body-s);
  font-weight: var(--fw-medium);
}
.picker__copy:hover {
  background: var(--color-selected);
  color: var(--color-text-primary);
}
@media (max-width: 767px) {
  .picker__row {
    flex-direction: column;
  }
  .picker__copy {
    height: 40px;
  }
}
</style>
