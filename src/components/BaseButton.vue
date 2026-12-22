<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const props = defineProps({
  variant: { type: String, default: 'primary' }, // primary | secondary | tint | link
  type: { type: String, default: 'button' },
  to: { type: [String, Object], default: null },
  href: { type: String, default: '' },
  disabled: { type: Boolean, default: false },
  block: { type: Boolean, default: false }
})

const tag = computed(() => (props.to ? RouterLink : props.href ? 'a' : 'button'))
const attrs = computed(() => {
  if (props.to) return { to: props.to }
  if (props.href) return { href: props.href, target: '_blank', rel: 'noopener noreferrer' }
  return { type: props.type, disabled: props.disabled }
})
</script>

<template>
  <component
    :is="tag"
    v-bind="attrs"
    class="btn"
    :class="[`btn--${variant}`, { 'btn--block': block, 'is-disabled': disabled }]"
    :aria-disabled="disabled || undefined"
  >
    <slot name="icon" />
    <slot />
  </component>
</template>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  padding: 0 20px;
  border-radius: var(--radius-md);
  border: 1px solid transparent;
  font-size: var(--fs-nav);
  font-weight: var(--fw-bold);
  white-space: nowrap;
  transition: background var(--transition), border-color var(--transition), color var(--transition),
    transform var(--transition), box-shadow var(--transition);
}
.btn--block {
  width: 100%;
}
.btn:focus-visible {
  box-shadow: var(--shadow-focus);
  outline: none;
}

/* Primary */
.btn--primary {
  background: var(--color-primary);
  color: var(--color-on-accent);
}
.btn--primary:hover {
  background: var(--color-primary-hover);
}
.btn--primary:active {
  background: var(--color-primary-pressed);
  transform: translateY(1px);
}

/* Secondary */
.btn--secondary {
  background: var(--color-input);
  border-color: var(--color-input-border);
  color: var(--color-text);
  font-weight: var(--fw-medium);
}
.btn--secondary:hover {
  background: var(--color-selected);
  border-color: var(--color-poster-border);
  color: var(--color-text-primary);
}
.btn--secondary:active {
  background: var(--color-bg);
  transform: translateY(1px);
}

/* Tint */
.btn--tint {
  background: var(--color-input);
  border-color: var(--color-input-border);
  color: var(--color-text);
  font-weight: var(--fw-medium);
}
.btn--tint:hover {
  background: var(--color-tint-bg);
  border-color: var(--color-tint-border);
  color: var(--color-accent-text);
}
.btn--tint:active {
  background: var(--color-tint-bg-soft);
}

/* External link */
.btn--link {
  min-height: 0;
  padding: 0;
  background: none;
  color: var(--color-text-primary);
  font-weight: var(--fw-semibold);
}
.btn--link:hover {
  color: var(--color-accent-text);
}
.btn--link:active {
  color: var(--color-primary-pressed);
}

/* Disabled */
.btn:disabled,
.btn.is-disabled {
  opacity: 0.45;
  pointer-events: none;
}
</style>
