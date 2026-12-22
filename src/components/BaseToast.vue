<script setup>
import AppIcon from './AppIcon.vue'
import { useToast } from '../composables/useToast'

const { state, hide } = useToast()
</script>

<template>
  <Teleport to="body">
    <Transition name="toast">
      <div v-if="state.visible" class="toast" role="status" aria-live="polite">
        <span class="toast__icon"><AppIcon name="check" :size="16" /></span>
        <span class="toast__text">{{ state.message }}</span>
        <button type="button" class="toast__close" aria-label="Закрыть уведомление" @click="hide">
          <AppIcon name="close" :size="16" />
        </button>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.toast {
  position: fixed;
  left: 50%;
  bottom: 32px;
  z-index: 200;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 12px;
  max-width: calc(100vw - 32px);
  padding: 14px 16px;
  background: var(--color-surface);
  border: 1px solid var(--color-tint-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-popover);
  color: var(--color-text-primary);
  font-weight: var(--fw-semibold);
}
.toast__icon {
  width: 24px;
  height: 24px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: var(--color-primary);
  color: var(--color-on-accent);
}
.toast__close {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  background: none;
  border: 0;
  border-radius: 6px;
  color: var(--color-text-caption);
}
.toast__close:hover {
  color: var(--color-text-primary);
  background: var(--color-input);
}
.toast-enter-active,
.toast-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translate(-50%, 12px);
}
@media (max-width: 767px) {
  .toast {
    left: 16px;
    right: 16px;
    bottom: 16px;
    transform: none;
  }
  .toast-enter-from,
  .toast-leave-to {
    transform: translateY(12px);
  }
}
</style>
