<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BaseInput from '@/components/ui/BaseInput.vue'
import { useCartStore } from '@/stores/cart.store'
import { useFavoritesStore } from '@/stores/favorites.store'
import { useProductsStore } from '@/stores/products.store'

const router = useRouter()
const route = useRoute()
const cartStore = useCartStore()
const favoritesStore = useFavoritesStore()
const productsStore = useProductsStore()

onMounted(() => {
  if (!productsStore.products.length) productsStore.loadProducts()
})

const searchValue = computed({
  get: () => productsStore.search,
  set: (value: string) => {
    productsStore.setSearch(value)
    if (value.trim() && route.name !== 'catalog') {
      router.push({ name: 'catalog' })
    }
  },
})
</script>

<template>
  <header class="app-header">
    <div class="container app-header__inner">
      <RouterLink to="/" class="logo" aria-label="Cyber home">
        <span class="logo__mark">▼</span>
        <span>cyber</span>
      </RouterLink>

      <div class="app-header__search">
        <BaseInput v-model="searchValue" placeholder="Search" />
      </div>

      <nav class="app-header__nav" aria-label="Main navigation">
        <RouterLink to="/catalog">Catalog</RouterLink>
        <RouterLink to="/favorites" class="nav-icon" aria-label="Favorite products">
          ♡
          <span v-if="favoritesStore.count" class="nav-badge">{{ favoritesStore.count }}</span>
        </RouterLink>
        <RouterLink to="/cart" class="nav-icon" aria-label="Shopping cart">
          🛒
          <span v-if="cartStore.count" class="nav-badge">{{ cartStore.count }}</span>
        </RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  position: sticky;
  top: 0;
  z-index: 50;
  height: 72px;
  border-bottom: 1px solid #e5e5e5;
  background: rgba(255, 255, 255, 0.96);
  backdrop-filter: blur(14px);
}

.app-header__inner {
  display: grid;
  grid-template-columns: 170px minmax(220px, 372px) 1fr;
  align-items: center;
  gap: 32px;
  height: 100%;
}

.logo {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: #000;
  font-weight: 700;
  font-size: 18px;
  text-decoration: none;
}

.logo__mark {
  display: inline-block;
  transform: rotate(45deg);
  font-size: 16px;
}

.app-header__nav {
  justify-self: end;
  display: flex;
  align-items: center;
  gap: 28px;
}

.app-header__nav a {
  color: #111;
  text-decoration: none;
  font-size: 15px;
}

.app-header__nav a.router-link-active {
  font-weight: 600;
}

.nav-icon {
  position: relative;
  display: inline-grid;
  place-items: center;
  min-width: 28px;
  font-size: 23px !important;
  line-height: 1;
}

.nav-badge {
  position: absolute;
  right: -9px;
  top: -9px;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: #000;
  color: #fff;
  font-size: 11px;
  font-weight: 700;
}

@media (max-width: 840px) {
  .app-header {
    height: auto;
  }

  .app-header__inner {
    grid-template-columns: 1fr auto;
    gap: 12px;
    padding-top: 12px;
    padding-bottom: 12px;
  }

  .app-header__search {
    grid-column: 1 / -1;
    grid-row: 2;
  }

  .app-header__nav {
    gap: 16px;
  }
}
</style>
