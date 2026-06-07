<script setup lang="ts">
const props = defineProps<{
  modelValue: number
  pages: number
}>()

const emit = defineEmits<{
  'update:modelValue': [value: number]
}>()

function setPage(page: number) {
  if (page < 1 || page > props.pages) return
  emit('update:modelValue', page)
}
</script>

<template>
  <nav v-if="pages > 1" class="pagination" aria-label="Products pagination">
    <button type="button" :disabled="modelValue === 1" @click="setPage(modelValue - 1)">‹</button>
    <button
      v-for="page in pages"
      :key="page"
      type="button"
      :class="{ active: modelValue === page }"
      @click="setPage(page)"
    >
      {{ page }}
    </button>
    <button type="button" :disabled="modelValue === pages" @click="setPage(modelValue + 1)">›</button>
  </nav>
</template>

<style scoped>
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-top: 40px;
}

.pagination button {
  width: 32px;
  height: 32px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  cursor: pointer;
}

.pagination button.active {
  background: #000;
  color: #fff;
}

.pagination button:disabled {
  cursor: not-allowed;
  opacity: 0.35;
}
</style>
