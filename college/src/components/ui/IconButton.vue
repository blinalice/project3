<script setup lang="ts">
defineProps<{
  label: string
  active?: boolean
}>()
</script>

<template>
  <button class="icon-button" :class="{ 'icon-button--active': active }" type="button" :aria-label="label">
    <slot />
  </button>
</template>

<style scoped>
.icon-button {
  position: relative;
  display: inline-grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 0;
  background: transparent;
  color: #111;
  cursor: pointer;
  font-size: 22px;
}

.icon-button--active {
  color: #ff0000;
}

.icon-button:hover {
  opacity: 0.72;
}
</style>
