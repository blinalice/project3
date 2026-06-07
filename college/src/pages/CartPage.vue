<script setup lang="ts">
import BaseButton from '@/components/ui/BaseButton.vue'
import EmptyState from '@/components/ui/EmptyState.vue'
import QuantityCounter from '@/components/product/QuantityCounter.vue'
import { useCartStore } from '@/stores/cart.store'

const cartStore = useCartStore()

function checkout() {
  alert('Order has been created!')
}
</script>

<template>
  <section class="cart-page container">
    <h1>Shopping Cart</h1>

    <EmptyState v-if="!cartStore.items.length" title="Cart is empty" text="Add products from the catalog to continue shopping.">
      <RouterLink to="/catalog"><BaseButton>Go to catalog</BaseButton></RouterLink>
    </EmptyState>

    <div v-else class="cart-page__layout">
      <div class="cart-list">
        <article v-for="item in cartStore.items" :key="item.product.id" class="cart-item">
          <img :src="item.product.image" :alt="item.product.name" />
          <div class="cart-item__info">
            <h2>{{ item.product.name }}</h2>
            <p>{{ item.product.article }}</p>
          </div>
          <QuantityCounter
            :quantity="item.quantity"
            @increase="cartStore.increase(item.product.id)"
            @decrease="cartStore.decrease(item.product.id)"
          />
          <strong>${{ item.product.price * item.quantity }}</strong>
          <button type="button" class="cart-item__remove" @click="cartStore.remove(item.product.id)">×</button>
        </article>
      </div>

      <aside class="summary">
        <h2>Order Summary</h2>
        <label>
          <span>Discount code / Promo code</span>
          <input placeholder="Code" />
        </label>
        <label class="summary__apply">
          <span>Your bonus card number</span>
          <div>
            <input placeholder="Enter Card Number" />
            <button type="button">Apply</button>
          </div>
        </label>

        <dl>
          <div>
            <dt>Subtotal</dt>
            <dd>${{ cartStore.subtotal }}</dd>
          </div>
          <div>
            <dt>Estimated Tax</dt>
            <dd>${{ cartStore.tax }}</dd>
          </div>
          <div>
            <dt>Estimated shipping & Handling</dt>
            <dd>${{ cartStore.shipping }}</dd>
          </div>
          <div class="summary__total">
            <dt>Total</dt>
            <dd>${{ cartStore.total }}</dd>
          </div>
        </dl>
        <BaseButton full size="lg" @click="checkout">Checkout</BaseButton>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.cart-page {
  padding-top: 80px;
  padding-bottom: 80px;
}

.cart-page h1 {
  margin: 0 0 40px;
  font-size: 24px;
  font-weight: 600;
}

.cart-page__layout {
  display: grid;
  grid-template-columns: 1fr 536px;
  gap: 48px;
  align-items: start;
}

.cart-list {
  display: grid;
  gap: 24px;
}

.cart-item {
  display: grid;
  grid-template-columns: 90px minmax(200px, 1fr) auto auto 32px;
  gap: 24px;
  align-items: center;
  border-bottom: 1px solid #a3a3a3;
  padding-bottom: 32px;
}

.cart-item img {
  width: 90px;
  height: 90px;
  object-fit: contain;
}

.cart-item h2 {
  margin: 0 0 8px;
  font-size: 16px;
  font-weight: 500;
  line-height: 1.35;
}

.cart-item p {
  margin: 0;
  color: #666;
}

.cart-item strong {
  min-width: 74px;
  text-align: right;
  font-size: 20px;
}

.cart-item__remove {
  border: 0;
  background: transparent;
  cursor: pointer;
  font-size: 26px;
  color: #777;
}

.summary {
  display: grid;
  gap: 24px;
  border: 1px solid #ebebeb;
  border-radius: 10px;
  padding: 56px 64px;
}

.summary h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
}

.summary label {
  display: grid;
  gap: 8px;
  color: #545454;
  font-size: 14px;
}

.summary input {
  width: 100%;
  min-height: 56px;
  border: 1px solid #cecece;
  border-radius: 7px;
  padding: 0 16px;
  font: inherit;
}

.summary__apply div {
  display: grid;
  grid-template-columns: 1fr auto;
}

.summary__apply input {
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}

.summary__apply button {
  border: 1px solid #000;
  border-left: 0;
  border-radius: 0 7px 7px 0;
  background: #fff;
  padding: 0 18px;
  cursor: pointer;
}

.summary dl {
  display: grid;
  gap: 16px;
  margin: 0;
}

.summary dl div {
  display: flex;
  justify-content: space-between;
  gap: 16px;
}

.summary dt,
.summary dd {
  margin: 0;
}

.summary dd {
  font-weight: 600;
}

.summary__total {
  padding-top: 8px;
  font-size: 18px;
  font-weight: 600;
}

@media (max-width: 1080px) {
  .cart-page__layout {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 680px) {
  .cart-item {
    grid-template-columns: 80px 1fr;
  }

  .cart-item strong,
  .cart-item__remove,
  .cart-item :deep(.quantity-counter) {
    justify-self: start;
  }

  .summary {
    padding: 32px 24px;
  }
}
</style>
