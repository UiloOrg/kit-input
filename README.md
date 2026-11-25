# UInput Input

English | [简体中文](https://github.com/UiloOrg/kit-input/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Single-line text input with sizes, invalid state, clearable and prefix/suffix slots.

- Category：Form
- Since：0.1.0
- Repository：[UiloOrg/kit-input](https://github.com/UiloOrg/kit-input)

## Install

```bash
pnpm add @uilo/kit-input
```

## Usage

```vue
<script setup lang="ts">
import { UFormField } from '@uilo/kit-form-field';
import { UIcon } from '@uilo/kit-icon';
import { ref } from 'vue';

import { UInput } from '@uilo/kit-input';

const value = ref('uilo');
const invalid = ref('bad value');
</script>

<template>
  <div class="demo">
    <UInput v-model="value" placeholder="App name" />
    <UInput v-model="value" clearable placeholder="Clearable" clear-label="Clear">
      <template #prefix><UIcon name="search" size="sm" /></template>
    </UInput>
    <UFormField label="App ID" hint="Lowercase letters, digits and dots" html-for="app-id">
      <UInput id="app-id" size="sm" placeholder="com.example.app" />
    </UFormField>
    <UFormField label="Invalid value" error="Enter a valid URL" html-for="bad">
      <UInput id="bad" v-model="invalid" invalid />
    </UFormField>
    <UInput model-value="Read-only content" readonly />
    <UInput model-value="Disabled content" disabled />
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: 420px;
}
</style>
```

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `FeaturesDemo.en-US.vue`: Prefix and suffix

## API

### Props

| Prop            | Type                                                                        | Default                   | Description                                |
| --------------- | --------------------------------------------------------------------------- | ------------------------- | ------------------------------------------ |
| `modelValue?`   | `string \| number`                                                          | `''`                      | Bound value.                               |
| `type?`         | `'text' \| 'password' \| 'email' \| 'search' \| 'number' \| 'url' \| 'tel'` | `'text'`                  | Native input type.                         |
| `size?`         | `InputSize`                                                                 | `'md'`                    | Control height.                            |
| `placeholder?`  | `string`                                                                    | `—`                       | Placeholder text.                          |
| `disabled?`     | `boolean`                                                                   | `false`                   | Whether interaction is disabled.           |
| `readonly?`     | `boolean`                                                                   | `false`                   | Read-only.                                 |
| `invalid?`      | `boolean`                                                                   | `false`                   | Invalid state, sets aria-invalid.          |
| `clearable?`    | `boolean`                                                                   | `false`                   | Show a clear button when there is a value. |
| `id?`           | `string`                                                                    | `—`                       | Native id.                                 |
| `name?`         | `string`                                                                    | `—`                       | Native name.                               |
| `autocomplete?` | `string`                                                                    | `—`                       | Native autocomplete.                       |
| `clearLabel?`   | `string`                                                                    | `内置“清除”（随 locale）` | Accessible name for the clear button.      |

### Events

| Event               | Payload               | Description                                        |
| ------------------- | --------------------- | -------------------------------------------------- |
| `update:modelValue` | `[value: string]`     | Emitted when the value changes.                    |
| `input`             | `[value: string]`     | Mirrors the native input event.                    |
| `change`            | `[value: string]`     | Emitted on blur or commit.                         |
| `clear`             | `[]`                  | Emitted when the clear button is clicked.          |
| `focus`             | `[event: FocusEvent]` | Emitted on focus.                                  |
| `blur`              | `[event: FocusEvent]` | Emitted on blur.                                   |
| `prepend`           | `[]`                  | Fired when the attached prepend button is clicked. |
| `append`            | `[]`                  | Fired when the attached append button is clicked.  |

### Slots

| Slot      | Payload | Description                                                                            |
| --------- | ------- | -------------------------------------------------------------------------------------- |
| `prepend` | —       | Attached button on the left, e.g. a protocol prefix or filter; clicking emits prepend. |
| `prefix`  | —       | Leading content.                                                                       |
| `suffix`  | —       | Trailing content.                                                                      |
| `append`  | —       | Attached button on the right, e.g. a search button; clicking emits append.             |

### Type definitions

#### `InputSize`

输入框尺寸。

```ts
'sm' | 'md' | 'lg';
```
