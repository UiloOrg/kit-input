<script setup lang="ts">
import { useComponentSize, useUiloLocale } from '@uilo/kit-config';
import { computed, useSlots } from 'vue';

import type { Emits, Props, Slots } from './input.types';

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  type: 'text',
  placeholder: '',
  disabled: false,
  readonly: false,
  invalid: false,
  clearable: false,
  clearLabel: '',
});
const emit = defineEmits<Emits>();

const size = useComponentSize(props, ['sm', 'md', 'lg']);
const { locale } = useUiloLocale();

defineSlots<Slots>();

const slots = useSlots();
const model = computed({
  get: () => String(props.modelValue ?? ''),
  set: (value: string) => emit('update:modelValue', value),
});

const clear = (): void => {
  model.value = '';
  emit('clear');
};

const onInput = (event: Event): void => {
  emit('input', (event.target as HTMLInputElement).value);
};

const onClear = (event: MouseEvent): void => {
  event.stopPropagation();
  clear();
};
</script>

<template>
  <div
    class="u-input"
    :class="[`u-input--${size}`, { 'is-disabled': disabled, 'is-invalid': invalid }]"
  >
    <span v-if="slots.prefix" class="u-input__prefix"><slot name="prefix" /></span>
    <input
      :id="id"
      v-model="model"
      class="u-input__control"
      :type="type"
      :name="name"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :autocomplete="autocomplete"
      v-bind="invalid ? { 'aria-invalid': 'true' } : {}"
      @input="onInput"
      @change="emit('change', ($event.target as HTMLInputElement).value)"
      @focus="emit('focus', $event)"
      @blur="emit('blur', $event)"
    />
    <button
      v-if="clearable && model && !disabled && !readonly"
      type="button"
      class="u-input__clear"
      :aria-label="clearLabel || locale.common.clear"
      @click="onClear"
    >
      ×
    </button>
    <span v-if="slots.suffix" class="u-input__suffix"><slot name="suffix" /></span>
  </div>
</template>

<style scoped>
.u-input {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-2);
  width: 100%;
  border: 1px solid var(--uilo-color-border-input);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  transition: border-color var(--uilo-duration-fast) var(--uilo-ease-out);
}

.u-input:focus-within {
  border-color: var(--uilo-color-action-primary);
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: 1px;
}

.u-input.is-invalid {
  border-color: var(--uilo-color-state-danger);
}

.u-input.is-disabled {
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-muted);
  cursor: not-allowed;
}

.u-input--sm {
  height: var(--uilo-control-height-sm);
  padding: 0 var(--uilo-space-2);
  font-size: var(--uilo-font-size-12);
}

.u-input--md {
  height: var(--uilo-control-height-md);
  padding: 0 var(--uilo-space-3);
  font-size: var(--uilo-font-size-13);
}

.u-input--lg {
  height: var(--uilo-control-height-lg);
  padding: 0 var(--uilo-space-4);
  font-size: var(--uilo-font-size-14);
}

.u-input__control {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: inherit;
  font: inherit;
}

.u-input__control::placeholder {
  color: var(--uilo-color-text-muted);
}

.u-input__prefix,
.u-input__suffix {
  display: inline-flex;
  align-items: center;
  color: var(--uilo-color-text-muted);
}

.u-input__clear {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  padding: 0;
  border: 0;
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-none);
  cursor: pointer;
}

.u-input__clear:hover {
  color: var(--uilo-color-text-primary);
}
</style>
