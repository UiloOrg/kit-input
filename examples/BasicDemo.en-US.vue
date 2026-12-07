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
    <UInput v-model="value" name="app-name" placeholder="App name" />
    <UInput v-model="value" name="clearable" clearable placeholder="Clearable" clear-label="Clear">
      <template #prefix><UIcon name="search" size="sm" /></template>
    </UInput>
    <UInput
      v-model="limited"
      name="limited"
      :maxlength="20"
      show-count
      placeholder="Up to 20 characters"
    />
    <UFormField label="App ID" hint="Lowercase letters, digits and dots" html-for="app-id">
      <UInput id="app-id" size="sm" placeholder="com.example.app" />
    </UFormField>
    <UFormField label="Invalid value" error="Enter a valid URL" html-for="bad">
      <UInput id="bad" v-model="invalid" invalid />
    </UFormField>
    <UInput model-value="Read-only content" name="readonly" readonly />
    <UInput model-value="Disabled content" name="disabled" disabled />
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: var(--uilo-size-420);
}
</style>
