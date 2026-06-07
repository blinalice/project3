export type SortType = 'rating' | 'price-asc' | 'price-desc' | 'name'

export interface ProductFilters {
  brands: string[]
  categories: string[]
  colors: string[]
  onlyAvailable: boolean
  minPrice: number | null
  maxPrice: number | null
}
