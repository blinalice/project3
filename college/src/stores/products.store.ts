import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { fetchProductById, fetchProducts } from '@/services/productsService'
import type { Product } from '@/types/product'
import type { ProductFilters, SortType } from '@/types/filter'

const PAGE_SIZE = 9

function uniq(values: string[]): string[] {
  return [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b))
}

export const useProductsStore = defineStore('products', () => {
  const products = ref<Product[]>([])
  const currentProduct = ref<Product | null>(null)
  const loading = ref(false)
  const error = ref('')
  const search = ref('')
  const sort = ref<SortType>('rating')
  const page = ref(1)
  const filters = ref<ProductFilters>({
    brands: [],
    categories: [],
    colors: [],
    onlyAvailable: false,
    minPrice: null,
    maxPrice: null,
  })

  const brands = computed(() => uniq(products.value.map((product) => product.brand)))
  const categories = computed(() => uniq(products.value.map((product) => product.category)))
  const colors = computed(() => uniq(products.value.map((product) => product.color || '')))

  const filteredProducts = computed(() => {
    const query = search.value.trim().toLowerCase()

    const result = products.value.filter((product) => {
      const bySearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)

      const byBrand = filters.value.brands.length === 0 || filters.value.brands.includes(product.brand)
      const byCategory =
        filters.value.categories.length === 0 || filters.value.categories.includes(product.category)
      const byColor = !product.color || filters.value.colors.length === 0 || filters.value.colors.includes(product.color)
      const byAvailability = !filters.value.onlyAvailable || product.isAvailable
      const byMin = filters.value.minPrice === null || product.price >= filters.value.minPrice
      const byMax = filters.value.maxPrice === null || product.price <= filters.value.maxPrice

      return bySearch && byBrand && byCategory && byColor && byAvailability && byMin && byMax
    })

    return [...result].sort((a, b) => {
      if (sort.value === 'price-asc') return a.price - b.price
      if (sort.value === 'price-desc') return b.price - a.price
      if (sort.value === 'name') return a.name.localeCompare(b.name)
      return b.rating - a.rating
    })
  })

  const pagesCount = computed(() => Math.max(1, Math.ceil(filteredProducts.value.length / PAGE_SIZE)))

  const paginatedProducts = computed(() => {
    const current = Math.min(page.value, pagesCount.value)
    const start = (current - 1) * PAGE_SIZE
    return filteredProducts.value.slice(start, start + PAGE_SIZE)
  })

  async function loadProducts() {
    loading.value = true
    error.value = ''

    try {
      products.value = await fetchProducts()
    } catch {
      error.value = 'Не удалось загрузить товары'
    } finally {
      loading.value = false
    }
  }

  async function loadProduct(id: number) {
    loading.value = true
    error.value = ''

    try {
      currentProduct.value = (await fetchProductById(id)) || null
    } catch {
      error.value = 'Не удалось загрузить товар'
      currentProduct.value = null
    } finally {
      loading.value = false
    }
  }

  function setSearch(value: string) {
    search.value = value
    page.value = 1
  }

  function setSort(value: SortType) {
    sort.value = value
    page.value = 1
  }

  function toggleFilter(field: 'brands' | 'categories' | 'colors', value: string) {
    const list = filters.value[field]
    if (list.includes(value)) {
      filters.value[field] = list.filter((item) => item !== value)
    } else {
      filters.value[field] = [...list, value]
    }
    page.value = 1
  }

  function setAvailability(value: boolean) {
    filters.value.onlyAvailable = value
    page.value = 1
  }

  function setPriceRange(minPrice: number | null, maxPrice: number | null) {
    filters.value.minPrice = minPrice
    filters.value.maxPrice = maxPrice
    page.value = 1
  }

  function clearFilters() {
    filters.value = {
      brands: [],
      categories: [],
      colors: [],
      onlyAvailable: false,
      minPrice: null,
      maxPrice: null,
    }
    page.value = 1
  }

  return {
    products,
    currentProduct,
    loading,
    error,
    search,
    sort,
    page,
    filters,
    brands,
    categories,
    colors,
    filteredProducts,
    paginatedProducts,
    pagesCount,
    loadProducts,
    loadProduct,
    setSearch,
    setSort,
    toggleFilter,
    setAvailability,
    setPriceRange,
    clearFilters,
  }
})
