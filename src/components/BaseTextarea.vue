<script setup>
import { useId } from 'vue'

const props = defineProps({
  modelValue: { type: String, default: '' },
  label: { type: String, default: '' },
  placeholder: { type: String, default: '' },
  maxlength: { type: Number, default: 500 },
  rows: { type: Number, default: 5 }
})
const emit = defineEmits(['update:modelValue'])
const id = useId()
</script>

<template>
  <div class="field">
    <label v-if="label" class="field__label" :for="id">{{ label }}</label>
    <textarea
      :id="id"
      class="field__area"
      :rows="rows"
      :maxlength="maxlength"
      :placeholder="placeholder"
      :value="modelValue"
      @input="emit('update:modelValue', $event.target.value)"
    />
    <span class="field__counter">{{ props.modelValue.length }} / {{ maxlength }}</span>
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
.field__area {
  width: 100%;
  min-height: 120px;
  padding: 12px 14px;
  resize: vertical;
  background: var(--color-input);
  border: 1px solid var(--color-input-border);
  border-radius: var(--radius-md);
  color: var(--color-text-primary);
  font-size: var(--fs-nav);
  line-height: 1.5;
  transition: border-color var(--transition), box-shadow var(--transition);
}
.field__area::placeholder {
  color: var(--color-text-caption);
}
.field__area:hover {
  border-color: var(--color-poster-border);
}
.field__area:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: var(--shadow-focus);
}
.field__counter {
  align-self: flex-end;
  font-size: var(--fs-tag);
  color: var(--color-text-caption);
}
</style>
