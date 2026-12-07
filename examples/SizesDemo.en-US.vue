<script setup lang="ts">
import { ref } from 'vue';

import { UInput } from '@uilo/kit-input';

const small = ref('Small');
const medium = ref('Default');
const large = ref('Large');
</script>

<template>
  <div class="demo">
    <UInput v-model="small" name="size-sm" size="sm" placeholder="Small" />
    <UInput v-model="medium" name="size-md" size="md" placeholder="Default" />
    <UInput v-model="large" name="size-lg" size="lg" placeholder="Large" />
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: var(--uilo-size-420);
}
</style>
