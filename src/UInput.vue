<script lang="ts">
/**
 * 输入框尺寸。
 * @en Input size.
 */
export type InputSize = 'sm' | 'md' | 'lg';

/** 输入框属性。 */
export interface Props {
  /**
   * 双向绑定值。
   * @default ''
   */
  modelValue?: string | number;
  /**
   * 原生 input 类型。
   * @default 'text'
   */
  type?: 'text' | 'password' | 'email' | 'search' | 'number' | 'url' | 'tel';
  /**
   * 控件高度。
   * @default 'md'
   */
  size?: InputSize;
  /** 占位文本。 */
  placeholder?: string;
  /**
   * 是否禁用。
   * @default false
   */
  disabled?: boolean;
  /**
   * 是否只读。
   * @default false
   */
  readonly?: boolean;
  /**
   * 错误态，写入 aria-invalid。
   * @default false
   */
  invalid?: boolean;
  /**
   * 有值时展示清空按钮。
   * @default false
   */
  clearable?: boolean;
  /** 原生 id。 */
  id?: string;
  /** 原生 name。 */
  name?: string;
  /** 原生 autocomplete。 */
  autocomplete?: string;
  /** 清空按钮的无障碍名称。
   * @default 内置“清除”（随 locale）
   * @defaultEn Built-in "Clear" (locale-aware)
   * @en Accessible name for the clear button; defaults to the current locale label. */
  clearLabel?: string;
}

/** 输入框事件。 */
export interface Emits {
  /** 输入值变化。 */
  'update:modelValue': [value: string];
  /** 原生 input 事件同步触发。 */
  input: [value: string];
  /** 失焦或提交时触发。 */
  change: [value: string];
  /** 点击清空按钮。 */
  clear: [];
  /** 获得焦点。 */
  focus: [event: FocusEvent];
  /** 失去焦点。 */
  blur: [event: FocusEvent];
  /**
   * 点击前缀按钮（prepend 插槽）。
   * @en Fired when the attached prepend button is clicked.
   */
  prepend: [];
  /**
   * 点击后缀按钮（append 插槽）。
   * @en Fired when the attached append button is clicked.
   */
  append: [];
}

/** 输入框插槽。 */
export interface Slots {
  /**
   * 左侧贴边按钮，例如协议前缀或筛选；点击触发 prepend 事件。
   * @en Attached button on the left, e.g. a protocol prefix or filter; clicking emits prepend.
   */
  prepend: () => unknown;
  /**
   * 输入区左侧内容，例如搜索图标。
   * @en Leading content inside the field, e.g. a search icon.
   */
  prefix: () => unknown;
  /**
   * 输入区右侧内容，例如单位。
   * @en Trailing content inside the field, e.g. a unit.
   */
  suffix: () => unknown;
  /**
   * 右侧贴边按钮，例如搜索按钮；点击触发 append 事件。
   * @en Attached button on the right, e.g. a search button; clicking emits append.
   */
  append: () => unknown;
}
</script>

<script setup lang="ts">
import { useComponentSize, useUiloLocale } from '@uilo/kit-config';
import { UIcon } from '@uilo/kit-icon';
import { computed, useSlots } from 'vue';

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
    <button
      v-if="slots.prepend"
      type="button"
      class="u-input__prepend"
      :disabled="disabled"
      @click="emit('prepend')"
    >
      <slot name="prepend" />
    </button>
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
      <UIcon name="close" size="sm" />
    </button>
    <span v-if="slots.suffix" class="u-input__suffix"><slot name="suffix" /></span>
    <button
      v-if="slots.append"
      type="button"
      class="u-input__append"
      :disabled="disabled"
      @click="emit('append')"
    >
      <slot name="append" />
    </button>
  </div>
</template>

<style scoped>
.u-input {
  --input-padding-x: var(--uilo-space-3);

  display: inline-flex;
  align-items: center;
  width: 100%;
  overflow: hidden;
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
  --input-padding-x: var(--uilo-space-2);

  height: var(--uilo-control-height-sm);
  padding: 0 var(--input-padding-x);
  font-size: var(--uilo-font-size-12);
}

.u-input--md {
  height: var(--uilo-control-height-md);
  padding: 0 var(--input-padding-x);
  font-size: var(--uilo-font-size-13);
}

.u-input--lg {
  --input-padding-x: var(--uilo-space-4);

  height: var(--uilo-control-height-lg);
  padding: 0 var(--input-padding-x);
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

.u-input__prepend,
.u-input__append {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  align-self: stretch;
  gap: var(--uilo-space-1);
  padding: 0 var(--input-padding-x);
  border: 0;
  background: var(--uilo-color-bg-accent);
  color: var(--uilo-color-text-primary);
  font: inherit;
}

.u-input:has(.u-input__prepend) {
  padding-left: 0;
}

.u-input:has(.u-input__append) {
  padding-right: 0;
}

.u-input__prepend {
  border-right: 1px solid var(--uilo-color-border-default);
  cursor: pointer;
}

.u-input__append {
  border-left: 1px solid var(--uilo-color-border-default);
  cursor: pointer;
}

.u-input__prepend:hover:not(:disabled),
.u-input__append:hover:not(:disabled) {
  background: var(--uilo-color-bg-subtle);
}

.u-input__prepend:active:not(:disabled),
.u-input__append:active:not(:disabled) {
  background: var(--uilo-color-border-subtle);
}

.u-input__prepend:disabled,
.u-input__append:disabled {
  color: var(--uilo-color-text-disabled);
  cursor: not-allowed;
}

.u-input__prefix,
.u-input__suffix {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  color: var(--uilo-color-text-muted);
}

.u-input__prefix {
  margin-right: var(--uilo-space-2);
}

.u-input__suffix {
  margin-left: var(--uilo-space-2);
}

.u-input__clear {
  display: inline-flex;
  margin-left: var(--uilo-space-2);
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  padding: 0;
  border: 0;
  border-radius: var(--uilo-radius-full);
  background: transparent;
  color: var(--uilo-color-text-muted);
  cursor: pointer;
}

.u-input__clear:hover {
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-primary);
}
</style>
