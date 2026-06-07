<script setup lang="ts">
import type { ProductSpec } from '@/types/product'

defineProps<{
  specs: ProductSpec[]
}>()
</script>

<template>
  <dl class="specs-list">
    <template v-for="spec in specs" :key="spec.label">
      <dt>{{ spec.label }}</dt>
      <dd>{{ spec.value }}</dd>
    </template>
  </dl>
</template>

<style scoped>
.specs-list {
  display: grid;
  margin: 0;
}

.specs-list div {
  display: contents;
}

.specs-list dt,
.specs-list dd {
  margin: 0;
  padding: 12px 0;
  border-bottom: 1px solid #cdcdcd;
  font-size: 14px;
}

.specs-list dt {
  color: #555;
}

.specs-list dd {
  text-align: right;
  color: #111;
}
</style>
