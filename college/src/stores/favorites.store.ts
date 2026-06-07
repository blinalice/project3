import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { useProductsStore } from '@/stores/products.store'
import { loadFromStorage, saveToStorage } from '@/utils/storage'

const STORAGE_KEY = 'cyber-favorites'

export const useFavoritesStore = defineStore('favorites', () => {
  const ids = ref<number[]>(loadFromStorage<number[]>(STORAGE_KEY, []))

  const productsStore = useProductsStore()
  const products = computed(() => productsStore.products.filter((product) => ids.value.includes(product.id)))
  const count = computed(() => ids.value.length)

  watch(ids, (value) => saveToStorage(STORAGE_KEY, value), { deep: true })

  function isFavorite(productId: number): boolean {
    return ids.value.includes(productId)
  }

  function toggle(productId: number) {
    if (isFavorite(productId)) {
      ids.value = ids.value.filter((id) => id !== productId)
      return
    }

    ids.value.push(productId)
  }

  function remove(productId: number) {
    ids.value = ids.value.filter((id) => id !== productId)
  }

  return { ids, products, count, isFavorite, toggle, remove }
})
