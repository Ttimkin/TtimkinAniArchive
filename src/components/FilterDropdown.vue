<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import AppIcon from './AppIcon.vue'

defineProps({
  label: { type: String, required: true },
  icon: { type: String, default: '' },
  active: { type: Boolean, default: false },
  align: { type: String, default: 'left' }
})

const open = ref(false)
const root = ref(null)

function toggle() {
  open.value = !open.value
}

function close() {
  open.value = false
}

function onDocClick(e) {
  if (root.value && !root.value.contains(e.target)) {
    close()
  }
}

function onKey(e) {
  if (e.key === 'Escape') {
    close()
  }
}

onMounted(() => {
  document.addEventListener('mousedown', onDocClick)
  document.addEventListener('keydown', onKey)
})

onBeforeUnmount(() => {
  document.removeEventListener('mousedown', onDocClick)
  document.removeEventListener('keydown', onKey)
})
</script>

<template>
  <div ref="root" class="dd">
    <button
      type="button"
      class="dd__btn"
      :class="{ 'is-active': active || open }"
      :aria-expanded="open"
      aria-haspopup="true"
      @click="toggle"
    >
      <AppIcon
        v-if="icon"
        :name="icon"
        :size="16"
      />

      <span>{{ label }}</span>

      <AppIcon
        name="chevron"
        :size="14"
        class="dd__chev"
        :class="{ 'is-open': open }"
      />
    </button>

    <Transition name="dd">
      <div v-if="open" class="dd__layer">
        <div
          class="dd__backdrop"
          @click="close"
        />

        <div
          class="dd__panel"
          :class="`dd__panel--${align}`"
          role="menu"
        >
          <div class="dd__grip" aria-hidden="true" />
          <slot :close="close" />
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.dd {
  position: relative;
  flex-shrink: 0;
}

.dd__btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 14px;
  background: var(--color-input);
  border: 1px solid var(--color-input-border);
  border-radius: var(--radius-md);
  color: var(--color-text);
  font-size: var(--fs-body-s);
  font-weight: var(--fw-medium);
  white-space: nowrap;
  transition:
    background var(--transition),
    border-color var(--transition),
    color var(--transition);
}

.dd__btn:hover {
  background: var(--color-selected);
  color: var(--color-text-primary);
}

.dd__btn:active {
  background: var(--color-bg);
}

.dd__btn.is-active {
  background: var(--color-tint-bg);
  border-color: var(--color-accent-bright);
  color: var(--color-accent-text);
}

.dd__chev {
  transition: transform var(--transition);
}

.dd__chev.is-open {
  transform: rotate(180deg);
}

.dd__backdrop {
  display: none;
}

.dd__grip {
  display: none;
}

.dd__panel {
  position: absolute;
  top: calc(100% + 8px);

  /* Окно фильтра располагается ниже шапки сайта */
  z-index: 30;

  min-width: 260px;
  max-width: 360px;
  padding: 8px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-popover);
}

.dd__panel--left {
  left: 0;
}

.dd__panel--right {
  right: 0;
}

.dd-enter-active,
.dd-leave-active {
  transition:
    opacity 0.15s ease,
    transform 0.15s ease;
}

.dd-enter-from,
.dd-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

/* Mobile: dropdown becomes a bottom sheet */
@media (max-width: 767px) {
  .dd__layer {
    position: fixed;
    inset: 0;

    /* Шапка остаётся поверх всплывающего окна */
    z-index: 30;
  }

  .dd__backdrop {
    display: block;
    position: absolute;
    inset: 0;
    background: rgba(10, 11, 16, 0.7);
  }

  .dd__panel {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    top: auto;
    max-width: none;
    max-height: 80vh;
    overflow: auto;
    padding: 12px 16px 24px;
    border-radius: var(--radius-xl) var(--radius-xl) 0 0;
    border-bottom: 0;
  }

  .dd__grip {
    display: block;
    width: 40px;
    height: 4px;
    margin: 0 auto 12px;
    border-radius: 2px;
    background: var(--color-input-border);
  }

  .dd-enter-from .dd__panel,
  .dd-leave-to .dd__panel {
    transform: translateY(100%);
  }

  .dd-enter-from,
  .dd-leave-to {
    transform: none;
  }
}
</style>