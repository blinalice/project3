<script setup lang="ts">
import { useRouter } from 'vue-router'
import BaseButton from '@/components/ui/BaseButton.vue'
import IconButton from '@/components/ui/IconButton.vue'
import { useCartStore } from '@/stores/cart.store'
import { useFavoritesStore } from '@/stores/favorites.store'
import type { Product } from '@/types/product'

const props = defineProps<{
  product: Product
}>()

const router = useRouter()
const cartStore = useCartStore()
const favoritesStore = useFavoritesStore()

function openProduct() {
  router.push({ name: 'product', params: { id: props.product.id } })
}

function addToCart() {
  cartStore.add(props.product)
}
</script>

<template>
  <article class="product-card">
    <IconButton
      class="product-card__favorite"
      label="Toggle favorite"
      :active="favoritesStore.isFavorite(product.id)"
      @click.stop="favoritesStore.toggle(product.id)"
    >
      {{ favoritesStore.isFavorite(product.id) ? '♥' : '♡' }}
    </IconButton>

    <button type="button" class="product-card__image-button" @click="openProduct">
      <img :src="product.image" :alt="product.name" loading="lazy" />
    </button>

    <h3 @click="openProduct">{{ product.name }}</h3>
    <div class="product-card__price-row">
      <strong>${{ product.price }}</strong>
      <span v-if="product.oldPrice">${{ product.oldPrice }}</span>
    </div>
    <BaseButton full size="sm" @click="addToCart">Buy Now</BaseButton>
  </article>
</template>

<style scoped>
.product-card {
  position: relative;
  display: grid;
  grid-template-rows: 168px minmax(52px, auto) auto auto;
  align-items: end;
  gap: 12px;
  min-height: 432px;
  border-radius: 9px;
  background: #f6f6f6;
  padding: 24px 24px 22px;
  text-align: center;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.product-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 16px 30px rgba(0, 0, 0, 0.08);
}

.product-card__favorite {
  position: absolute;
  right: 14px;
  top: 14px;
  color: #909090;
}

.product-card__image-button {
  border: 0;
  background: transparent;
  padding: 0;
  cursor: pointer;
}

.product-card img {
  width: 160px;
  height: 160px;
  object-fit: contain;
}

.product-card h3 {
  align-self: start;
  margin: 0;
  color: #000;
  font-size: 16px;
  font-weight: 500;
  line-height: 1.35;
  cursor: pointer;
}

.product-card__price-row {
  display: flex;
  justify-content: center;
  align-items: baseline;
  gap: 8px;
}

.product-card strong {
  font-size: 24px;
  font-weight: 600;
}

.product-card span {
  color: #8a8a8a;
  text-decoration: line-through;
}

@media (max-width: 600px) {
  .product-card {
    min-height: 390px;
  }
}
</style>
