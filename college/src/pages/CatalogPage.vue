<script setup lang="ts">
import { onMounted } from 'vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import ProductCard from '@/components/product/ProductCard.vue'
import ProductFilters from '@/components/product/ProductFilters.vue'
import PaginationBar from '@/components/product/PaginationBar.vue'
import { useProductsStore } from '@/stores/products.store'
import type { SortType } from '@/types/filter'

const productsStore = useProductsStore()

onMounted(() => {
  if (!productsStore.products.length) productsStore.loadProducts()
})
</script>

<template>
  <section class="catalog-page container">
    <ProductFilters />

    <div class="catalog-page__content">
      <div class="catalog-page__toolbar">
        <p>Selected Products: <strong>{{ productsStore.filteredProducts.length }}</strong></p>
        <select :value="productsStore.sort" @change="productsStore.setSort(($event.target as HTMLSelectElement).value as SortType)">
          <option value="rating">By rating</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="name">By name</option>
        </select>
      </div>

      <div v-if="productsStore.loading" class="catalog-page__loading">Loading products...</div>
      <EmptyState
        v-else-if="!productsStore.filteredProducts.length"
        title="Products not found"
        text="Try to change the search query or clear filters."
      />
      <template v-else>
        <div class="catalog-page__grid">
          <ProductCard v-for="product in productsStore.paginatedProducts" :key="product.id" :product="product" />
        </div>
        <PaginationBar v-model="productsStore.page" :pages="productsStore.pagesCount" />
      </template>
    </div>
  </section>
</template>

<style scoped>
.catalog-page {
  display: grid;
  grid-template-columns: 256px 1fr;
  gap: 48px;
  padding-top: 48px;
  padding-bottom: 56px;
}

.catalog-page__toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  margin-bottom: 24px;
}

.catalog-page__toolbar p {
  margin: 0;
  color: #6c6c6c;
}

.catalog-page__toolbar strong {
  color: #000;
}

.catalog-page__toolbar select {
  min-width: 220px;
  min-height: 40px;
  border: 1px solid #d4d4d4;
  border-radius: 8px;
  background: #fff;
  padding: 0 14px;
  font: inherit;
}

.catalog-page__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.catalog-page__loading {
  display: grid;
  place-items: center;
  min-height: 300px;
  color: #777;
}

@media (max-width: 980px) {
  .catalog-page {
    grid-template-columns: 1fr;
  }

  .catalog-page__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .catalog-page__toolbar {
    align-items: stretch;
    flex-direction: column;
  }

  .catalog-page__grid {
    grid-template-columns: 1fr;
  }
}
</style>
