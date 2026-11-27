# UInput 输入框

[English](https://github.com/UiloOrg/kit-input/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

单行文本输入，支持尺寸、无效态、可清空与前后缀。

- 分类：表单
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-input](https://github.com/UiloOrg/kit-input)
- 文档：[uilo.dev/zh-CN/components/input](https://uilo.dev/zh-CN/components/input)

## 安装

```bash
pnpm add @uilo/kit-input
```

## 使用

```ts
import { UInput } from '@uilo/kit-input';
```

## 示例

### 基础用法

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
    <UInput v-model="value" placeholder="应用名称" />
    <UInput v-model="value" clearable placeholder="可清空" clear-label="清空">
      <template #prefix><UIcon name="search" size="sm" /></template>
    </UInput>
    <UFormField label="应用 ID" hint="小写字母、数字与点" html-for="app-id">
      <UInput id="app-id" size="sm" placeholder="com.example.app" />
    </UFormField>
    <UFormField label="非法值" error="请输入合法地址" html-for="bad">
      <UInput id="bad" v-model="invalid" invalid />
    </UFormField>
    <UInput model-value="只读内容" readonly />
    <UInput model-value="禁用内容" disabled />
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

### 前缀与后缀

```vue
<script setup lang="ts">
import { UIcon } from '@uilo/kit-icon';
import { ref } from 'vue';

import { UInput } from '@uilo/kit-input';

const search = ref('');
const email = ref('');
const weight = ref('12');
const site = ref('uilo.dev');
const keyword = ref('');
const action = ref('');

const onSearch = (): void => {
  action.value = `搜索：${search.value.trim()}`;
};

const onVisit = (): void => {
  action.value = `访问：https://${site.value.trim()}`;
};

const onFilter = (): void => {
  action.value = `筛选：${keyword.value.trim() || '全部应用'}`;
};
</script>

<template>
  <div class="demo-list">
    <section class="demo-item">
      <h3 class="demo-item__title">后缀按钮（append）</h3>
      <p class="demo-item__desc">按钮与输入框贴合为按钮组，点击或回车触发搜索。</p>
      <UInput
        v-model="search"
        type="search"
        name="search"
        autocomplete="off"
        placeholder="搜索应用"
        @keyup.enter="onSearch"
        @append="onSearch"
      >
        <template #prefix><UIcon name="search" size="sm" /></template>
        <template #append>搜索</template>
      </UInput>
      <p v-if="action" class="hint">{{ action }}</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">前缀区块（prepend）</h3>
      <p class="demo-item__desc">前置协议文本 + 后缀访问按钮，组合成输入组。</p>
      <UInput v-model="site" name="site" placeholder="uilo.dev" @append="onVisit">
        <template #prepend>https://</template>
        <template #append>访问</template>
      </UInput>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">可点击前缀</h3>
      <p class="demo-item__desc">prepend 与 append 都支持点击事件，可分别绑定。</p>
      <UInput
        v-model="keyword"
        name="keyword"
        placeholder="筛选应用"
        @prepend="onFilter"
        @append="onFilter"
      >
        <template #prepend><UIcon name="filter" size="sm" /></template>
        <template #append>筛选</template>
      </UInput>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">原生类型</h3>
      <p class="demo-item__desc">type 透传原生 input，例如 email 触发浏览器校验与键盘。</p>
      <UInput
        v-model="email"
        type="email"
        name="email"
        autocomplete="email"
        placeholder="name@example.com"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">框内后缀（suffix）</h3>
      <p class="demo-item__desc">suffix 用于单位等轻量内容，不贴边。</p>
      <UInput v-model="weight" name="weight" placeholder="重量">
        <template #suffix>kg</template>
      </UInput>
    </section>
  </div>
</template>

<style scoped>
.demo-list {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: 420px;
}

.demo-item {
  display: grid;
  justify-items: start;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-item__desc,
.hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
```

## API

### 属性

| 属性            | 类型                                                                        | 默认值                    | 说明                        |
| --------------- | --------------------------------------------------------------------------- | ------------------------- | --------------------------- |
| `modelValue?`   | `string \| number`                                                          | `''`                      | 双向绑定值。                |
| `type?`         | `'text' \| 'password' \| 'email' \| 'search' \| 'number' \| 'url' \| 'tel'` | `'text'`                  | 原生 input 类型。           |
| `size?`         | `InputSize`                                                                 | `'md'`                    | 控件高度。                  |
| `placeholder?`  | `string`                                                                    | `—`                       | 占位文本。                  |
| `disabled?`     | `boolean`                                                                   | `false`                   | 是否禁用。                  |
| `readonly?`     | `boolean`                                                                   | `false`                   | 是否只读。                  |
| `invalid?`      | `boolean`                                                                   | `false`                   | 错误态，写入 aria-invalid。 |
| `clearable?`    | `boolean`                                                                   | `false`                   | 有值时展示清空按钮。        |
| `id?`           | `string`                                                                    | `—`                       | 原生 id。                   |
| `name?`         | `string`                                                                    | `—`                       | 原生 name。                 |
| `autocomplete?` | `string`                                                                    | `—`                       | 原生 autocomplete。         |
| `clearLabel?`   | `string`                                                                    | `内置“清除”（随 locale）` | 清空按钮的无障碍名称。      |

### 事件

| 事件                | 参数                  | 说明                           |
| ------------------- | --------------------- | ------------------------------ |
| `update:modelValue` | `[value: string]`     | 输入值变化。                   |
| `input`             | `[value: string]`     | 原生 input 事件同步触发。      |
| `change`            | `[value: string]`     | 失焦或提交时触发。             |
| `clear`             | `[]`                  | 点击清空按钮。                 |
| `focus`             | `[event: FocusEvent]` | 获得焦点。                     |
| `blur`              | `[event: FocusEvent]` | 失去焦点。                     |
| `prepend`           | `[]`                  | 点击前缀按钮（prepend 插槽）。 |
| `append`            | `[]`                  | 点击后缀按钮（append 插槽）。  |

### 插槽

| 插槽      | 参数 | 说明                                                      |
| --------- | ---- | --------------------------------------------------------- |
| `prepend` | —    | 左侧贴边按钮，例如协议前缀或筛选；点击触发 prepend 事件。 |
| `prefix`  | —    | 输入区左侧内容，例如搜索图标。                            |
| `suffix`  | —    | 输入区右侧内容，例如单位。                                |
| `append`  | —    | 右侧贴边按钮，例如搜索按钮；点击触发 append 事件。        |

### 类型定义

#### `InputSize`

输入框尺寸。

```ts
'sm' | 'md' | 'lg';
```
