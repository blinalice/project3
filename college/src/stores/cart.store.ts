import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import type { CartItem, Product } from '@/types/product'
import { loadFromStorage, saveToStorage } from '@/utils/storage'

const STORAGE_KEY = 'cyber-cart'
const TAX = 50
const SHIPPING = 29

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>(loadFromStorage<CartItem[]>(STORAGE_KEY, []))

  const count = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0))
  const subtotal = computed(() =>
    items.value.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
  )
  const tax = computed(() => (items.value.length ? TAX : 0))
  const shipping = computed(() => (items.value.length ? SHIPPING : 0))
  const total = computed(() => subtotal.value + tax.value + shipping.value)

  watch(items, (value) => saveToStorage(STORAGE_KEY, value), { deep: true })

  function add(product: Product) {
    const existing = items.value.find((item) => item.product.id === product.id)
    if (existing) {
      existing.quantity += 1
      return
    }
    items.value.push({ product, quantity: 1 })
  }

  function remove(productId: number) {
    items.value = items.value.filter((item) => item.product.id !== productId)
  }

  function increase(productId: number) {
    const item = items.value.find((cartItem) => cartItem.product.id === productId)
    if (item) item.quantity += 1
  }

  function decrease(productId: number) {
    const item = items.value.find((cartItem) => cartItem.product.id === productId)
    if (!item) return

    if (item.quantity <= 1) {
      remove(productId)
      return
    }

    item.quantity -= 1
  }

  function clear() {
    items.value = []
  }

  return { items, count, subtotal, tax, shipping, total, add, remove, increase, decrease, clear }
})
