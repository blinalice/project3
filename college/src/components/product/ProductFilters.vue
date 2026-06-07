<script setup lang="ts">
import { ref, watch } from 'vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { useProductsStore } from '@/stores/products.store'

const productsStore = useProductsStore()
const minPrice = ref<string>('')
const maxPrice = ref<string>('')

watch([minPrice, maxPrice], () => {
  productsStore.setPriceRange(
    minPrice.value ? Number(minPrice.value) : null,
    maxPrice.value ? Number(maxPrice.value) : null,
  )
})

function clearAll() {
  minPrice.value = ''
  maxPrice.value = ''
  productsStore.clearFilters()
}
</script>

<template>
  <aside class="filters">
    <section class="filters__section">
      <div class="filters__header">
        <h2>Brand</h2>
        <span>⌃</span>
      </div>
      <label class="filters__search">
        <span>⌕</span>
        <input placeholder="Search" />
      </label>
      <label v-for="brand in productsStore.brands" :key="brand" class="filters__check">
        <input
          type="checkbox"
          :checked="productsStore.filters.brands.includes(brand)"
          @change="productsStore.toggleFilter('brands', brand)"
        />
        <span>{{ brand }}</span>
        <small>{{ productsStore.products.filter((product) => product.brand === brand).length }}</small>
      </label>
    </section>

    <section class="filters__section">
      <div class="filters__header">
        <h2>Category</h2>
        <span>⌄</span>
      </div>
      <label v-for="category in productsStore.categories" :key="category" class="filters__check">
        <input
          type="checkbox"
          :checked="productsStore.filters.categories.includes(category)"
          @change="productsStore.toggleFilter('categories', category)"
        />
        <span>{{ category }}</span>
      </label>
    </section>

    <section class="filters__section filters__section--line">
      <div class="filters__header">
        <h2>Battery capacity</h2>
        <span>⌄</span>
      </div>
    </section>
    <section class="filters__section filters__section--line">
      <div class="filters__header">
        <h2>Screen type</h2>
        <span>⌄</span>
      </div>
    </section>
    <section class="filters__section filters__section--line">
      <div class="filters__header">
        <h2>Screen diagonal</h2>
        <span>⌄</span>
      </div>
    </section>
    <section class="filters__section filters__section--line">
      <div class="filters__header">
        <h2>Protection class</h2>
        <span>⌄</span>
      </div>
    </section>
    <section class="filters__section filters__section--line">
      <div class="filters__header">
        <h2>Built-in memory</h2>
        <span>⌄</span>
      </div>
    </section>

    <section class="filters__section">
      <div class="filters__header">
        <h2>Price</h2>
      </div>
      <div class="filters__price">
        <input v-model="minPrice" type="number" placeholder="Min" />
        <input v-model="maxPrice" type="number" placeholder="Max" />
      </div>
      <label class="filters__check">
        <input
          type="checkbox"
          :checked="productsStore.filters.onlyAvailable"
          @change="productsStore.setAvailability(($event.target as HTMLInputElement).checked)"
        />
        <span>In Stock</span>
      </label>
    </section>

    <BaseButton variant="outline" full @click="clearAll">Clear filters</BaseButton>
  </aside>
</template>

<style scoped>
.filters {
  display: grid;
  align-content: start;
  gap: 24px;
}

.filters__section {
  display: grid;
  gap: 12px;
}

.filters__section--line {
  border-top: 1px solid #b5b5b5;
  padding-top: 18px;
}

.filters__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.filters__header h2 {
  margin: 0;
  font-size: 16px;
  font-weight: 500;
}

.filters__search,
.filters__price input {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  border-radius: 8px;
  background: #f5f5f5;
  padding: 0 12px;
  color: #9b9b9b;
}

.filters__search input,
.filters__price input {
  width: 100%;
  border: 0;
  outline: 0;
  background: transparent;
  font: inherit;
}

.filters__check {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #111;
  font-size: 14px;
  cursor: pointer;
}

.filters__check small {
  color: #929292;
}

.filters__check input {
  accent-color: #000;
}

.filters__price {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
</style>
