<script setup lang="ts">
defineProps<{
  title: string
  text?: string
}>()
</script>

<template>
  <section class="empty-state">
    <div class="empty-state__icon">⌁</div>
    <h2>{{ title }}</h2>
    <p v-if="text">{{ text }}</p>
    <slot />
  </section>
</template>

<style scoped>
.empty-state {
  min-height: 360px;
  display: grid;
  place-items: center;
  align-content: center;
  gap: 14px;
  text-align: center;
  color: #111;
}

.empty-state__icon {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: #f5f5f5;
  font-size: 36px;
  color: #777;
}

.empty-state h2 {
  font-size: clamp(26px, 4vw, 42px);
  margin: 0;
}

.empty-state p {
  max-width: 500px;
  margin: 0;
  color: #777;
}
</style>
