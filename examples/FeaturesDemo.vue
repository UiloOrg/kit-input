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
  max-width: var(--uilo-size-420);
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
