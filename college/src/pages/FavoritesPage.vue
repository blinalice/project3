<script setup lang="ts">
import { onMounted } from 'vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import ProductGrid from '@/components/product/ProductGrid.vue'
import { useFavoritesStore } from '@/stores/favorites.store'
import { useProductsStore } from '@/stores/products.store'

const productsStore = useProductsStore()
const favoritesStore = useFavoritesStore()

onMounted(() => {
  if (!productsStore.products.length) productsStore.loadProducts()
})
</script>

<template>
  <section class="favorites-page container">
    <h1>Favorite</h1>

    <EmptyState v-if="!favoritesStore.products.length" title="No favorite products" text="Click the heart icon on products you like.">
      <RouterLink to="/catalog"><BaseButton>Go to catalog</BaseButton></RouterLink>
    </EmptyState>

    <ProductGrid v-else :products="favoritesStore.products" />
  </section>
</template>

<style scoped>
.favorites-page {
  padding-top: 80px;
  padding-bottom: 80px;
}

.favorites-page h1 {
  margin: 0 0 40px;
  font-size: 24px;
  font-weight: 600;
}
</style>
