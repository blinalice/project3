<script setup lang="ts">
defineProps<{
  rating: number
}>()
</script>

<template>
  <div class="stars" :aria-label="`Rating ${rating}`">
    <span v-for="index in 5" :key="index" :class="{ filled: index <= Math.round(rating) }">★</span>
  </div>
</template>

<style scoped>
.stars {
  display: inline-flex;
  gap: 2px;
  color: #dedede;
  font-size: 16px;
}

.filled {
  color: #ffb800;
}
</style>
