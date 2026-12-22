<script setup>
import { useId } from 'vue'
import AppIcon from './AppIcon.vue'

defineProps({
  modelValue: { type: String, default: '' },
  label: { type: String, default: '' },
  required: { type: Boolean, default: false },
  placeholder: { type: String, default: '' },
  type: { type: String, default: 'text' },
  icon: { type: String, default: '' },
  error: { type: String, default: '' },
  removable: { type: Boolean, default: false }
})
const emit = defineEmits(['update:modelValue', 'blur', 'remove'])
const id = useId()
</script>

<template>
  <div class="field" :class="{ 'has-error': error }">
    <label v-if="label" class="field__label" :for="id">
      {{ label }} <span v-if="required" class="field__req">*</span>
    </label>
    <div class="field__row">
      <div class="field__control">
        <AppIcon v-if="icon" :name="icon" :size="18" class="field__icon" />
        <input
          :id="id"
          class="field__input"
          :class="{ 'has-icon': icon }"
          :type="type"
          :value="modelValue"
          :placeholder="placeholder"
          :aria-invalid="!!error"
          @input="emit('update:modelValue', $event.target.value)"
          @blur="emit('blur')"
        />
      </div>
      <button v-if="removable" type="button" class="field__remove" aria-label="Удалить ссылку" @click="emit('remove')">
        <AppIcon name="trash" :size="18" />
      </button>
    </div>
    <p v-if="error" class="field__error" role="alert">
      <AppIcon name="error" :size="14" />
      {{ error }}
    </p>
  </div>
</template>

<style scoped>
.field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.field__label {
  font-size: var(--fs-body-s);
  font-weight: var(--fw-semibold);
  color: var(--color-text-primary);
}
.field__req {
  color: var(--color-accent-text);
}
.field__row {
  display: flex;
  gap: 8px;
  align-items: center;
}
.field__control {
  position: relative;
  flex: 1;
  min-width: 0;
}
.field__icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-icon-disabled);
  pointer-events: none;
}
.field__input {
  width: 100%;
  height: 48px;
  padding: 0 14px;
  background: var(--color-input);
  border: 1px solid var(--color-input-border);
  border-radius: var(--radius-md);
  color: var(--color-text-primary);
  font-size: var(--fs-nav);
  transition: border-color var(--transition), background var(--transition), box-shadow var(--transition);
}
.field__input.has-icon {
  padding-left: 42px;
}
.field__input::placeholder {
  color: var(--color-text-caption);
}
.field__input:hover {
  border-color: var(--color-poster-border);
}
.field__input:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: var(--shadow-focus);
}
.has-error .field__input {
  background: var(--color-tint-bg-soft);
  border-color: var(--color-error);
}
.has-error .field__icon {
  color: var(--color-error);
}
.field__error {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: var(--fs-tag);
  color: var(--color-error);
}
.field__remove {
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  background: var(--color-input);
  border: 1px solid var(--color-input-border);
  border-radius: var(--radius-md);
  color: var(--color-text-caption);
  transition: color var(--transition), border-color var(--transition), background var(--transition);
}
.field__remove:hover {
  color: var(--color-error);
  border-color: var(--color-error);
  background: var(--color-tint-bg-soft);
}
</style>
