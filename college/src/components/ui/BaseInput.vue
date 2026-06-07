<script setup lang="ts">
defineProps<{
  modelValue: string | number | null
  placeholder?: string
  type?: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<template>
  <label class="base-input">
    <span class="base-input__icon" aria-hidden="true">⌕</span>
    <input
      :type="type || 'text'"
      :placeholder="placeholder"
      :value="modelValue ?? ''"
      @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    />
  </label>
</template>

<style scoped>
.base-input {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  border-radius: 8px;
  background: #f5f5f5;
  padding: 0 16px;
  color: #989898;
}

.base-input input {
  width: 100%;
  border: 0;
  outline: 0;
  background: transparent;
  color: #111;
  font: inherit;
}

.base-input input::placeholder {
  color: #989898;
}

.base-input__icon {
  font-size: 20px;
  line-height: 1;
}
</style>
