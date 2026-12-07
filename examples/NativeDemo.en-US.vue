<script setup lang="ts">
import { ULabel } from '@uilo/kit-label';
import { ref } from 'vue';

import { UInput } from '@uilo/kit-input';

const email = ref('');
const search = ref('');
</script>

<template>
  <div class="demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Native validation and description</h3>
      <ULabel id="input-native-label" html-for="input-native" text="Email" />
      <UInput
        id="input-native"
        v-model="email"
        name="email"
        type="email"
        autocomplete="email"
        inputmode="email"
        required
        :minlength="5"
        pattern="[^@\s]+@[^@\s]+\.[^@\s]+"
        aria-labelledby="input-native-label"
        aria-describedby="input-native-hint"
        placeholder="name@example.com"
      />
      <p id="input-native-hint" class="demo-hint">Use a work email in the form name@example.com.</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Without a visible label</h3>
      <UInput
        v-model="search"
        name="search"
        aria-label="Search"
        clearable
        placeholder="Search components"
      />
    </section>
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: var(--uilo-size-420);
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo-hint {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
}
</style>
