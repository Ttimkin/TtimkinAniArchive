<template>
  <span class="tag"><slot /></span>
</template>

<style scoped>
.tag {
  display: inline-flex;
  align-items: center;
  height: 24px;
  padding: 0 8px;
  background: var(--color-input);
  border: 1px solid var(--color-input-border);
  border-radius: 6px;
  font-size: var(--fs-tag);
  font-weight: var(--fw-medium);
  color: var(--color-text-tag);
  white-space: nowrap;
}
</style>
