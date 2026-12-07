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
  action.value = `Searching: ${search.value.trim()}`;
};

const onVisit = (): void => {
  action.value = `Visit: https://${site.value.trim()}`;
};

const onFilter = (): void => {
  action.value = `Filtering: ${keyword.value.trim() || 'all apps'}`;
};
</script>

<template>
  <div class="demo-list">
    <section class="demo-item">
      <h3 class="demo-item__title">Attached suffix button (append)</h3>
      <p class="demo-item__desc">
        The button joins the field as a group; click or press Enter to search.
      </p>
      <UInput
        v-model="search"
        type="search"
        name="search"
        autocomplete="off"
        placeholder="Search apps"
        @keyup.enter="onSearch"
        @append="onSearch"
      >
        <template #prefix><UIcon name="search" size="sm" /></template>
        <template #append>Search</template>
      </UInput>
      <p v-if="action" class="hint">{{ action }}</p>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Attached prefix block (prepend)</h3>
      <p class="demo-item__desc">A protocol prefix plus a visit button forms an input group.</p>
      <UInput v-model="site" name="site" placeholder="uilo.dev" @append="onVisit">
        <template #prepend>https://</template>
        <template #append>Visit</template>
      </UInput>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Clickable prefix</h3>
      <p class="demo-item__desc">
        Both prepend and append emit click events that can be bound separately.
      </p>
      <UInput
        v-model="keyword"
        name="keyword"
        placeholder="Filter apps"
        @prepend="onFilter"
        @append="onFilter"
      >
        <template #prepend><UIcon name="filter" size="sm" /></template>
        <template #append>Filter</template>
      </UInput>
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Native input types</h3>
      <p class="demo-item__desc">
        type is passed to the native input, e.g. email for browser validation.
      </p>
      <UInput
        v-model="email"
        type="email"
        name="email"
        autocomplete="email"
        placeholder="name@example.com"
      />
    </section>

    <section class="demo-item">
      <h3 class="demo-item__title">Inline suffix</h3>
      <p class="demo-item__desc">
        Use suffix for light content such as a unit; it stays inside the field.
      </p>
      <UInput v-model="weight" name="weight" placeholder="Weight">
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
