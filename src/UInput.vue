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
  /**
   * 展示字符计数。
   * @default false
   * @en Show the character count.
   */
  showCount?: boolean;
  /**
   * 原生最大长度。
   * @en Native maximum length.
   */
  maxlength?: number;
  /**
   * 原生最小长度。
   * @en Native minimum length.
   */
  minlength?: number;
  /**
   * 原生 pattern。
   * @en Native pattern.
   */
  pattern?: string;
  /**
   * 原生 inputmode。
   * @en Native inputmode.
   */
  inputmode?: 'none' | 'text' | 'tel' | 'url' | 'email' | 'numeric' | 'decimal' | 'search';
  /**
   * 是否必填。
   * @default false
   * @en Whether required.
   */
  required?: boolean;
  /** 原生 id。 */
  id?: string;
  /** 原生 name。 */
  name?: string;
  /** 原生 autocomplete。 */
  autocomplete?: string;
  /**
   * 无可见标签时的可访问名称。
   * @en Accessible name when no visible label is available.
   */
  ariaLabel?: string;
  /**
   * 关联可见标签的 id。
   * @en Id of the visible label.
   */
  ariaLabelledby?: string;
  /**
   * 关联提示或错误文本的 id。
   * @en Id of the hint or error text.
   */
  ariaDescribedby?: string;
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

/** 输入框实例。 */
export interface Expose {
  /** 原生输入元素。 */
  input: HTMLInputElement | null;
  /** 聚焦。 */
  focus: () => void;
  /** 失焦。 */
  blur: () => void;
  /** 选中输入内容。 */
  select: () => void;
  /** 清空输入。 */
  clear: () => void;
}
</script>

<script setup lang="ts">
import { useComponentSize, useUiloLocale, useComponentProps } from '@uilo/kit-config';
import { UIcon } from '@uilo/kit-icon';
import { computed, nextTick, ref, useAttrs, useSlots } from 'vue';

import type { HTMLAttributes } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  modelValue: '',
  type: 'text',
  placeholder: '',
  disabled: false,
  readonly: false,
  invalid: false,
  clearable: false,
  showCount: false,
  maxlength: undefined,
  minlength: undefined,
  pattern: '',
  inputmode: undefined,
  required: false,
  id: undefined,
  name: '',
  autocomplete: '',
  ariaLabel: '',
  ariaLabelledby: '',
  ariaDescribedby: '',
  clearLabel: '',
});
const emit = defineEmits<Emits>();
const props = useComponentProps('UInput', rawProps);
defineOptions({ inheritAttrs: false });
defineSlots<Slots>();

const resolvedSize = useComponentSize(props, ['sm', 'md', 'lg'], 'UInput');
const { locale } = useUiloLocale();
const slots = useSlots();
const attrs = useAttrs();
const inputRef = ref<HTMLInputElement>();
const model = computed({
  get: () => String(props.modelValue ?? ''),
  set: (value: string) => emit('update:modelValue', value),
});
const rootAttrs = computed(() => ({
  class: attrs.class as HTMLAttributes['class'],
  style: attrs.style as HTMLAttributes['style'],
}));
const controlAttrs = computed(() => {
  const rest = { ...attrs };
  delete rest.class;
  delete rest.style;
  return rest;
});
const count = computed(() => model.value.length);
const countText = computed(() =>
  props.maxlength === undefined ? String(count.value) : `${count.value} / ${props.maxlength}`,
);

const clear = (): void => {
  model.value = '';
  emit('clear');
  void nextTick(() => inputRef.value?.focus());
};

const onInput = (event: Event): void => {
  emit('input', (event.target as HTMLInputElement).value);
};

const onClear = (event: MouseEvent): void => {
  event.stopPropagation();
  clear();
};

const focus = (): void => inputRef.value?.focus();
const blur = (): void => inputRef.value?.blur();
const select = (): void => inputRef.value?.select();

defineExpose({ input: inputRef, focus, blur, select, clear });
</script>

<template>
  <div
    v-bind="rootAttrs"
    class="u-input"
    :class="[
      `u-input--${resolvedSize}`,
      { 'is-disabled': disabled, 'is-readonly': readonly, 'is-invalid': invalid },
    ]"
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
      v-bind="controlAttrs"
      :id="id"
      ref="inputRef"
      v-model="model"
      class="u-input__control"
      :type="type"
      :name="name || undefined"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :autocomplete="autocomplete || undefined"
      :required="required"
      :maxlength="maxlength"
      :minlength="minlength"
      :pattern="pattern || undefined"
      :inputmode="inputmode"
      :aria-label="ariaLabel || undefined"
      :aria-labelledby="ariaLabelledby || undefined"
      :aria-describedby="ariaDescribedby || undefined"
      :aria-invalid="invalid ? 'true' : undefined"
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
    <span v-if="showCount" class="u-input__count">{{ countText }}</span>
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
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-input);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  transition:
    border-color var(--uilo-duration-fast) var(--uilo-ease-out),
    background-color var(--uilo-duration-fast) var(--uilo-ease-out);
}

.u-input:hover:not(.is-disabled) {
  border-color: var(--uilo-color-border-strong);
}

.u-input:focus-within {
  border-color: var(--uilo-color-action-primary);
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-pixel-offset);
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
  min-height: var(--uilo-control-height-touch-min);
  padding: 0 var(--input-padding-x);
  font-size: var(--uilo-font-size-input-sm);
}

.u-input--md {
  height: var(--uilo-control-height-md);
  min-height: var(--uilo-control-height-touch-min);
  padding: 0 var(--input-padding-x);
  font-size: var(--uilo-font-size-input-md);
}

.u-input--lg {
  --input-padding-x: var(--uilo-space-4);

  height: var(--uilo-control-height-lg);
  min-height: var(--uilo-control-height-touch-min);
  padding: 0 var(--input-padding-x);
  font-size: var(--uilo-font-size-input-lg);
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
  border-right: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  cursor: pointer;
}

.u-input__append {
  border-left: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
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

.u-input__prepend:focus-visible,
.u-input__append:focus-visible,
.u-input__clear:focus-visible {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: calc(var(--uilo-focus-ring-offset) * -1);
}

.u-input__prefix,
.u-input__suffix,
.u-input__count {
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

.u-input__count {
  margin-left: var(--uilo-space-2);
  font-size: var(--uilo-font-size-12);
  font-variant-numeric: tabular-nums;
}

.u-input__clear {
  display: inline-flex;
  margin-left: var(--uilo-space-2);
  align-items: center;
  justify-content: center;
  width: var(--uilo-size-20);
  height: var(--uilo-size-20);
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
