<script setup lang="ts">
import { ref } from 'vue';

import { UInput } from '@uilo/kit-input';

const small = ref('小尺寸');
const medium = ref('默认尺寸');
const large = ref('大尺寸');
</script>

<template>
  <div class="demo">
    <UInput v-model="small" name="size-sm" size="sm" placeholder="小尺寸" />
    <UInput v-model="medium" name="size-md" size="md" placeholder="默认尺寸" />
    <UInput v-model="large" name="size-lg" size="lg" placeholder="大尺寸" />
  </div>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: var(--uilo-size-420);
}
</style>
