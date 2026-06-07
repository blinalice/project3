<script setup lang="ts">
defineProps<{
  quantity: number
}>()

const emit = defineEmits<{
  increase: []
  decrease: []
}>()
</script>

<template>
  <div class="quantity-counter">
    <button type="button" @click="emit('decrease')">−</button>
    <span>{{ quantity }}</span>
    <button type="button" @click="emit('increase')">+</button>
  </div>
</template>

<style scoped>
.quantity-counter {
  display: inline-grid;
  grid-template-columns: 32px 34px 32px;
  align-items: center;
  gap: 6px;
}

.quantity-counter button {
  width: 32px;
  height: 32px;
  border: 0;
  border-radius: 50%;
  background: #f4f4f4;
  cursor: pointer;
  font-size: 18px;
}

.quantity-counter span {
  text-align: center;
  font-weight: 500;
}
</style>
