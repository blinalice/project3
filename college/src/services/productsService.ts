import { api, getBackendImageUrl } from '@/services/api'
import { localProducts } from '@/data/localProducts'
import type { BackendProductRaw, Product } from '@/types/product'

function toNumber(value: unknown, fallback = 0): number {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : fallback
}

function getName(raw: BackendProductRaw): string {
  return (
    raw.product_name ||
    raw.name ||
    raw.title ||
    raw.product_types?.product_name ||
    `Product ${raw.id || ''}`
  )
}

function getImage(raw: BackendProductRaw, fallback: Product): string {
  const image =
    raw.image ||
    raw.image_link ||
    raw.images?.[0]?.image_link ||
    raw.images?.[0]?.url ||
    raw.product_images?.[0]?.image_link ||
    raw.product_images?.[0]?.url

  return getBackendImageUrl(image) || fallback.image
}

function inferCategory(raw: BackendProductRaw, name: string, fallback: Product): string {
  if (raw.category) return raw.category

  const value = name.toLowerCase()
  if (value.includes('iphone') || value.includes('galaxy z') || value.includes('phone')) return 'Phones'
  if (value.includes('watch')) return 'Smart Watches'
  if (value.includes('camera')) return 'Cameras'
  if (value.includes('airpods') || value.includes('buds') || value.includes('headphones')) return 'Headphones'
  if (value.includes('macbook') || value.includes('ipad')) return 'Computers'
  if (value.includes('playstation') || value.includes('vision')) return 'Gaming'

  return fallback.category
}

export function normalizeBackendProduct(raw: BackendProductRaw, index = 0): Product {
  const fallback = localProducts[index % localProducts.length]
  const name = getName(raw)
  const originalPrice = toNumber(raw.price, fallback.oldPrice || fallback.price)
  const discountPrice = raw.discount_price === null || raw.discount_price === undefined ? null : toNumber(raw.discount_price)
  const currentPrice = discountPrice && discountPrice > 0 ? discountPrice : originalPrice
  const image = getImage(raw, fallback)

  return {
    id: toNumber(raw.id, fallback.id),
    name,
    price: currentPrice,
    oldPrice: discountPrice && discountPrice > 0 && originalPrice !== discountPrice ? originalPrice : fallback.oldPrice,
    article: `#${String(raw.id || fallback.id).padStart(8, '0')}`,
    brand: raw.brand || fallback.brand,
    category: inferCategory(raw, name, fallback),
    color: raw.color || fallback.color,
    image,
    images: [image, ...fallback.images.filter((item) => item !== image)].slice(0, 4),
    rating: toNumber(raw.rating, fallback.rating),
    reviews: toNumber(raw.count_review, fallback.reviews),
    isAvailable: raw.is_available ?? fallback.isAvailable,
    description: fallback.description,
    specs: fallback.specs,
    isNew: fallback.isNew,
    isBestseller: fallback.isBestseller,
    isFeatured: fallback.isFeatured,
    discount: fallback.discount,
  }
}

export async function fetchProducts(): Promise<Product[]> {
  try {
    const { data } = await api.get<BackendProductRaw[]>('/products')
    if (Array.isArray(data) && data.length > 0) {
      return data.map((item, index) => normalizeBackendProduct(item, index))
    }
  } catch {
    // If backend is not started, the project continues to work with local data.
  }

  return localProducts
}

export async function fetchProductById(id: number): Promise<Product | undefined> {
  try {
    const { data } = await api.get<BackendProductRaw>(`/products/${id}`)
    if (data) return normalizeBackendProduct(data, id - 1)
  } catch {
    // fallback below
  }

  return localProducts.find((product) => product.id === id)
}
