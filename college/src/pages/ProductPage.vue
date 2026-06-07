<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import BaseButton from '@/components/ui/BaseButton.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import ProductGrid from '@/components/product/ProductGrid.vue'
import ProductSpecs from '@/components/product/ProductSpecs.vue'
import RatingStars from '@/components/product/RatingStars.vue'
import { useCartStore } from '@/stores/cart.store'
import { useFavoritesStore } from '@/stores/favorites.store'
import { useProductsStore } from '@/stores/products.store'

const route = useRoute()
const productsStore = useProductsStore()
const cartStore = useCartStore()
const favoritesStore = useFavoritesStore()
const activeImage = ref('')

const productId = computed(() => Number(route.params.id))
const product = computed(() => productsStore.currentProduct)

const relatedProducts = computed(() => {
  if (!product.value) return []
  return productsStore.products
    .filter((item) => item.id !== product.value?.id && item.category === product.value?.category)
    .slice(0, 4)
})

async function loadProduct() {
  if (!productsStore.products.length) await productsStore.loadProducts()
  await productsStore.loadProduct(productId.value)
  activeImage.value = productsStore.currentProduct?.images[0] || productsStore.currentProduct?.image || ''
}

onMounted(loadProduct)
watch(productId, loadProduct)
</script>

<template>
  <section class="product-page">
    <div v-if="productsStore.loading" class="product-page__loading">Loading product...</div>
    <EmptyState v-else-if="!product" title="Product not found" text="The product may have been removed." />
    <template v-else>
      <section class="product-hero container">
        <div class="product-gallery">
          <button
            v-for="image in product.images"
            :key="image"
            type="button"
            :class="{ active: image === activeImage }"
            @click="activeImage = image"
          >
            <img :src="image" :alt="product.name" />
          </button>
        </div>
        <div class="product-main-image">
          <img :src="activeImage || product.image" :alt="product.name" />
        </div>

        <div class="product-info">
          <h1>{{ product.name }}</h1>
          <div class="product-info__price">
            <strong>${{ product.price }}</strong>
            <span v-if="product.oldPrice">${{ product.oldPrice }}</span>
          </div>

          <div class="product-info__spec-cards">
            <article v-for="spec in product.specs.slice(0, 6)" :key="spec.label">
              <small>{{ spec.label }}</small>
              <strong>{{ spec.value }}</strong>
            </article>
          </div>

          <p>{{ product.description }}</p>

          <div class="product-info__actions">
            <BaseButton variant="outline" full @click="favoritesStore.toggle(product.id)">
              {{ favoritesStore.isFavorite(product.id) ? 'Remove from Wishlist' : 'Add to Wishlist' }}
            </BaseButton>
            <BaseButton full @click="cartStore.add(product)">Add to Cart</BaseButton>
          </div>

          <div class="product-info__benefits">
            <article>
              <span>🚚</span>
              <p>Free Delivery<br /><strong>1-2 day</strong></p>
            </article>
            <article>
              <span>📦</span>
              <p>In Stock<br /><strong>Today</strong></p>
            </article>
            <article>
              <span>🛡</span>
              <p>Guaranteed<br /><strong>1 year</strong></p>
            </article>
          </div>
        </div>
      </section>

      <section class="details-section">
        <div class="container details-section__box">
          <h2>Details</h2>
          <p>
            Just as a book is judged by its cover, the first thing you notice when you pick up a
            modern smartphone is the display. Advanced technologies allow you to practically level
            the display frames and cutouts, leaving no room for bold design solutions.
          </p>
          <ProductSpecs :specs="product.specs" />
        </div>
      </section>

      <section class="reviews container">
        <article class="reviews__score">
          <strong>{{ product.rating }}</strong>
          <span>of {{ product.reviews }} reviews</span>
          <RatingStars :rating="product.rating" />
        </article>
      </section>

      <section class="related container">
        <h2>Related Products</h2>
        <ProductGrid :products="relatedProducts.length ? relatedProducts : productsStore.products.slice(0, 4)" />
      </section>
    </template>
  </section>
</template>

<style scoped>
.product-page__loading {
  min-height: 420px;
  display: grid;
  place-items: center;
  color: #777;
}

.product-hero {
  display: grid;
  grid-template-columns: 82px minmax(340px, 1fr) minmax(380px, 536px);
  gap: 48px;
  align-items: center;
  padding-top: 72px;
  padding-bottom: 112px;
}

.product-gallery {
  display: grid;
  gap: 24px;
}

.product-gallery button {
  width: 74px;
  height: 92px;
  border: 1px solid transparent;
  border-radius: 8px;
  background: #fff;
  cursor: pointer;
  opacity: 0.5;
}

.product-gallery button.active {
  opacity: 1;
  border-color: #bbb;
}

.product-gallery img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.product-main-image img {
  width: 100%;
  max-height: 520px;
  object-fit: contain;
}

.product-info h1 {
  margin: 0 0 18px;
  font-size: clamp(32px, 5vw, 48px);
  font-weight: 500;
}

.product-info__price {
  display: flex;
  align-items: baseline;
  gap: 16px;
  margin-bottom: 24px;
}

.product-info__price strong {
  font-size: 32px;
  font-weight: 500;
}

.product-info__price span {
  color: #a0a0a0;
  font-size: 24px;
  text-decoration: line-through;
}

.product-info__spec-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.product-info__spec-cards article {
  border-radius: 7px;
  background: #f4f4f4;
  padding: 12px;
}

.product-info__spec-cards small {
  display: block;
  color: #a7a7a7;
  font-size: 12px;
}

.product-info__spec-cards strong {
  display: block;
  margin-top: 4px;
  font-size: 14px;
  font-weight: 500;
}

.product-info p {
  color: #6c6c6c;
  line-height: 1.6;
}

.product-info__actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin: 32px 0;
}

.product-info__benefits {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.product-info__benefits article {
  display: flex;
  gap: 10px;
  align-items: center;
}

.product-info__benefits span {
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  border-radius: 9px;
  background: #f4f4f4;
}

.product-info__benefits p {
  margin: 0;
  color: #a0a0a0;
  font-size: 14px;
}

.product-info__benefits strong {
  color: #111;
  font-weight: 500;
}

.details-section {
  background: #fafafa;
  padding: 80px 0;
}

.details-section__box {
  border-radius: 8px;
  background: #fff;
  padding: 48px;
}

.details-section h2,
.related h2 {
  margin: 0 0 28px;
  font-size: 24px;
  font-weight: 500;
}

.details-section p {
  margin: 0 0 28px;
  color: #777;
  line-height: 1.7;
}

.reviews {
  padding-top: 80px;
  padding-bottom: 40px;
}

.reviews__score {
  width: 184px;
  min-height: 192px;
  display: grid;
  place-items: center;
  align-content: center;
  gap: 8px;
  border-radius: 25px;
  background: #fafafa;
}

.reviews__score strong {
  font-size: 56px;
  font-weight: 500;
}

.reviews__score span {
  color: #777;
}

.related {
  padding-bottom: 80px;
}

@media (max-width: 1040px) {
  .product-hero {
    grid-template-columns: 80px 1fr;
  }

  .product-info {
    grid-column: 1 / -1;
  }
}

@media (max-width: 680px) {
  .product-hero {
    grid-template-columns: 1fr;
    padding-top: 40px;
    padding-bottom: 60px;
  }

  .product-gallery {
    display: flex;
    overflow-x: auto;
  }

  .product-info__actions,
  .product-info__benefits,
  .product-info__spec-cards {
    grid-template-columns: 1fr;
  }

  .details-section__box {
    padding: 28px;
  }
}
</style>
