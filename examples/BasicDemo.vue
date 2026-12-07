<script setup lang="ts">
import { UFormField } from '@uilo/kit-form-field';
import { UIcon } from '@uilo/kit-icon';
import { ref } from 'vue';

import { UInput } from '@uilo/kit-input';

const value = ref('uilo');
const limited = ref('uilo');
const invalid = ref('bad value');
</script>

<template>
  <div class="demo">
    <UInput v-model="value" name="app-name" placeholder="应用名称" />
    <UInput v-model="value" name="clearable" clearable placeholder="可清空" clear-label="清空">
      <template #prefix><UIcon name="search" size="sm" /></template>
    </UInput>
    <UInput
      v-model="limited"
      name="limited"
      :maxlength="20"
      show-count
      placeholder="最多 20 个字符"
    />
    <UFormField label="应用 ID" hint="小写字母、数字与点" html-for="app-id">
      <UInput id="app-id" size="sm" placeholder="com.example.app" />
    </UFormField>
    <UFormField label="非法值" error="请输入合法地址" html-for="bad">
      <UInput id="bad" v-model="invalid" invalid />
    </UFormField>
    <UInput model-value="只读内容" name="readonly" readonly />
    <UInput model-value="禁用内容" name="disabled" disabled />
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: var(--uilo-size-420);
}
</style>
