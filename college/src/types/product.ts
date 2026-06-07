export interface ProductSpec {
  label: string
  value: string
}

export interface Product {
  id: number
  name: string
  price: number
  oldPrice?: number
  article: string
  brand: string
  category: string
  subcategory?: string
  color?: string
  image: string
  images: string[]
  rating: number
  reviews: number
  isAvailable: boolean
  description: string
  specs: ProductSpec[]
  isNew?: boolean
  isBestseller?: boolean
  isFeatured?: boolean
  discount?: number
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface BackendProductRaw {
  id?: number | string
  price?: number | string
  discount_price?: number | string | null
  product_name?: string
  title?: string
  name?: string
  brand?: string
  category?: string
  color?: string
  guarantee?: number | string
  rating?: number | string
  count_review?: number | string
  is_available?: boolean
  store_address?: string | null
  product_types?: {
    id?: number
    product_name?: string
  }
  category_id?: number | string
  product_type_id?: number | string
  images?: Array<{ image_link?: string; url?: string }>
  product_images?: Array<{ image_link?: string; url?: string }>
  image?: string
  image_link?: string
}
