<script setup>
import { onBeforeUnmount, watch } from 'vue'
import AppIcon from './AppIcon.vue'

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  title: { type: String, default: '' },
  width: { type: String, default: '640px' }
})
const emit = defineEmits(['update:modelValue', 'close'])

function close() {
  emit('update:modelValue', false)
  emit('close')
}
function onKey(e) {
  if (e.key === 'Escape') close()
}

watch(
  () => props.modelValue,
  (open) => {
    document.body.classList.toggle('is-locked', open)
    if (open) window.addEventListener('keydown', onKey)
    else window.removeEventListener('keydown', onKey)
  }
)
onBeforeUnmount(() => {
  document.body.classList.remove('is-locked')
  window.removeEventListener('keydown', onKey)
})
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="modelValue" class="modal" @mousedown.self="close">
        <div class="modal__dialog" role="dialog" aria-modal="true" :aria-label="title" :style="{ '--w': width }">
          <header class="modal__head">
            <h2 class="modal__title">{{ title }}</h2>
            <button type="button" class="modal__close" aria-label="Закрыть" @click="close">
              <AppIcon name="close" :size="20" />
            </button>
          </header>
          <div class="modal__body"><slot :close="close" /></div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: grid;
  place-items: center;
  padding: 24px;
  background: rgba(10, 11, 16, 0.7);
}
.modal__dialog {
  width: 100%;
  max-width: var(--w);
  max-height: calc(100vh - 48px);
  overflow: auto;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-popover);
}
.modal__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 24px 24px 0;
}
.modal__title {
  font-size: var(--fs-h2-panel);
}
.modal__close {
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  background: transparent;
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  color: var(--color-text-caption);
  transition: background var(--transition), color var(--transition);
}
.modal__close:hover {
  background: var(--color-input);
  color: var(--color-text-primary);
}
.modal__body {
  padding: 16px 24px 24px;
}
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s ease;
}
.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

@media (max-width: 767px) {
  .modal {
    align-items: end;
    padding: 0;
  }
  .modal__dialog {
    max-width: none;
    max-height: 92vh;
    border-radius: var(--radius-xl) var(--radius-xl) 0 0;
    border-bottom: 0;
  }
  .modal__head {
    padding: 20px 16px 0;
  }
  .modal__body {
    padding: 12px 16px 20px;
  }
}
</style>
