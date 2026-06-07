<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import BaseButton from '@/components/ui/BaseButton.vue'
import ProductGrid from '@/components/product/ProductGrid.vue'
import { homeImages } from '@/data/localProducts'
import { useProductsStore } from '@/stores/products.store'

const productsStore = useProductsStore()
const activeTab = ref<'newArrival' | 'bestseller' | 'featured'>('newArrival')

onMounted(() => {
  if (!productsStore.products.length) productsStore.loadProducts()
})

const tabProducts = computed(() => {
  if (activeTab.value === 'bestseller') {
    return productsStore.products.filter((product) => product.isBestseller).slice(0, 8)
  }

  if (activeTab.value === 'featured') {
    return productsStore.products.filter((product) => product.isFeatured).slice(0, 8)
  }

  return productsStore.products.filter((product) => product.isNew).slice(0, 8)
})

const popularProducts = computed(() => productsStore.products.slice(4, 8))
const discountProducts = computed(() => productsStore.products.filter((product) => product.discount).slice(0, 4))

const categories = [
  { title: 'Phones', icon: '📱' },
  { title: 'Smart Watches', icon: '⌚' },
  { title: 'Cameras', icon: '📷' },
  { title: 'Headphones', icon: '🎧' },
  { title: 'Computers', icon: '💻' },
  { title: 'Gaming', icon: '🎮' },
]
</script>

<template>
  <div class="home-page">
    <section class="hero">
      <div class="container hero__inner">
        <div class="hero__content">
          <p>Pro.Beyond.</p>
          <h1>IPhone 14 <strong>Pro</strong></h1>
          <span>Created to change everything for the better. For everyone</span>
          <RouterLink to="/catalog"><BaseButton variant="outline" size="lg">Shop Now</BaseButton></RouterLink>
        </div>
        <img :src="homeImages.iphoneHero" alt="iPhone 14 Pro" />
      </div>
    </section>

    <section class="promo-grid">
      <article class="promo promo--playstation">
        <img :src="homeImages.playstation" alt="Playstation 5" />
        <div>
          <h2>Playstation 5</h2>
          <p>Incredibly powerful CPUs, GPUs, and an SSD with integrated I/O will redefine your PlayStation experience.</p>
        </div>
      </article>
      <article class="promo promo--airpods">
        <img :src="homeImages.airpodsSmall" alt="AirPods Max" />
        <div>
          <h2>Apple AirPods Max</h2>
          <p>Computational audio. Listen, it's powerful</p>
        </div>
      </article>
      <article class="promo promo--vision">
        <img :src="homeImages.visionProSmall" alt="Apple Vision Pro" />
        <div>
          <h2>Apple Vision Pro</h2>
          <p>An immersive way to experience entertainment</p>
        </div>
      </article>
      <article class="promo promo--macbook">
        <div>
          <h2>Macbook <strong>Air</strong></h2>
          <p>The new 15-inch MacBook Air makes room for more of what you love with a spacious Liquid Retina display.</p>
          <RouterLink to="/catalog"><BaseButton variant="outline">Shop Now</BaseButton></RouterLink>
        </div>
        <img :src="homeImages.macbookProduct" alt="Macbook Air" />
      </article>
    </section>

    <section class="categories section-block">
      <div class="container">
        <div class="section-heading">
          <h2>Browse By Category</h2>
          <div class="section-heading__arrows">‹ ›</div>
        </div>
        <div class="categories__grid">
          <RouterLink
            v-for="category in categories"
            :key="category.title"
            to="/catalog"
            class="category-card"
            @click="productsStore.toggleFilter('categories', category.title)"
          >
            <span>{{ category.icon }}</span>
            <strong>{{ category.title }}</strong>
          </RouterLink>
        </div>
      </div>
    </section>

    <section class="section-block">
      <div class="container">
        <div class="tabs">
          <button type="button" :class="{ active: activeTab === 'newArrival' }" @click="activeTab = 'newArrival'">New Arrival</button>
          <button type="button" :class="{ active: activeTab === 'bestseller' }" @click="activeTab = 'bestseller'">Bestseller</button>
          <button type="button" :class="{ active: activeTab === 'featured' }" @click="activeTab = 'featured'">Featured Products</button>
        </div>
        <ProductGrid :products="tabProducts" />
      </div>
    </section>

    <section class="popular">
      <article v-for="product in popularProducts" :key="product.id" class="popular__card">
        <img :src="product.images[1] || product.image" :alt="product.name" />
        <h2>{{ product.category === 'Computers' ? product.name.split(' ')[1] || product.name : product.brand }}</h2>
        <p>iPad combines a magnificent 10.2 inch Retina display, incredible performance, multitasking and ease of use.</p>
        <RouterLink :to="`/product/${product.id}`"><BaseButton variant="outline">Shop Now</BaseButton></RouterLink>
      </article>
    </section>

    <section class="section-block">
      <div class="container">
        <h2 class="plain-title">Discounts up to -50%</h2>
        <ProductGrid :products="discountProducts" />
      </div>
    </section>

    <section class="summer-sale">
      <img class="summer-sale__left" :src="homeImages.tabletBlue" alt="Tablet" />
      <div class="summer-sale__content">
        <h2>Big Summer <em>Sale</em></h2>
        <p>Commodo fames vitae vitae leo mauris in. Eu consequat.</p>
        <RouterLink to="/catalog"><BaseButton variant="outline">Shop Now</BaseButton></RouterLink>
      </div>
      <img class="summer-sale__right" :src="homeImages.iphonePurpleLarge" alt="iPhone" />
    </section>
  </div>
</template>

<style scoped>
.hero {
  overflow: hidden;
  background: #211c24;
  color: #fff;
}

.hero__inner {
  display: grid;
  grid-template-columns: 1fr 520px;
  align-items: center;
  min-height: 632px;
}

.hero__content p {
  margin: 0 0 24px;
  color: rgba(255, 255, 255, 0.4);
  font-size: 25px;
  font-weight: 600;
}

.hero__content h1 {
  margin: 0;
  font-size: clamp(56px, 7vw, 96px);
  font-weight: 200;
  letter-spacing: -0.04em;
}

.hero__content h1 strong {
  font-weight: 700;
}

.hero__content span {
  display: block;
  margin: 24px 0 32px;
  color: #909090;
  font-size: 18px;
}

.hero img {
  width: 100%;
  max-height: 620px;
  object-fit: contain;
  transform: translateY(56px);
}

.hero :deep(.base-button--outline) {
  color: #fff;
  border-color: #fff;
}

.promo-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-areas:
    'playstation macbook'
    'airpods macbook'
    'vision macbook';
}

.promo {
  overflow: hidden;
  display: flex;
  align-items: center;
  min-height: 272px;
  background: #ededed;
}

.promo h2 {
  margin: 0 0 12px;
  color: #000;
  font-size: clamp(32px, 5vw, 64px);
  line-height: 1.08;
  font-weight: 300;
}

.promo h2 strong {
  font-weight: 600;
}

.promo p {
  max-width: 370px;
  margin: 0;
  color: #909090;
  line-height: 1.6;
}

.promo img {
  max-width: 52%;
  object-fit: contain;
}

.promo--playstation {
  grid-area: playstation;
  background: #fff;
}

.promo--airpods {
  grid-area: airpods;
  background: #ededed;
}

.promo--vision {
  grid-area: vision;
  background: #353535;
  color: #fff;
}

.promo--vision h2 {
  color: #fff;
}

.promo--macbook {
  grid-area: macbook;
  justify-content: space-between;
  padding-left: 56px;
  background: #ededed;
}

.promo--macbook img {
  max-width: 54%;
  transform: translateX(16%);
}

.section-block {
  padding: 80px 0;
}

.categories {
  background: #fafafa;
}

.section-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
}

.section-heading h2,
.plain-title {
  margin: 0;
  font-size: 24px;
  font-weight: 500;
}

.section-heading__arrows {
  font-size: 28px;
  letter-spacing: 16px;
}

.categories__grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 32px;
}

.category-card {
  min-height: 128px;
  display: grid;
  place-items: center;
  align-content: center;
  gap: 8px;
  border-radius: 15px;
  background: #ededed;
  color: #000;
  text-decoration: none;
}

.category-card span {
  font-size: 32px;
}

.category-card strong {
  font-weight: 500;
}

.tabs {
  display: flex;
  gap: 32px;
  margin-bottom: 32px;
}

.tabs button {
  border: 0;
  border-bottom: 2px solid transparent;
  background: transparent;
  padding: 0 0 8px;
  color: #8b8b8b;
  cursor: pointer;
  font: inherit;
  font-size: 18px;
}

.tabs button.active {
  color: #000;
  border-color: #000;
}

.popular {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}

.popular__card {
  display: grid;
  align-content: start;
  gap: 16px;
  min-height: 640px;
  padding: 48px 32px 56px;
  background: #fff;
}

.popular__card:nth-child(2) {
  background: #f9f9f9;
}

.popular__card:nth-child(3) {
  background: #eaeaea;
}

.popular__card:nth-child(4) {
  background: #2c2c2c;
  color: #fff;
}

.popular__card img {
  width: 100%;
  height: 280px;
  object-fit: contain;
}

.popular__card h2 {
  margin: 0;
  font-size: 33px;
  font-weight: 300;
}

.popular__card p {
  margin: 0;
  color: #909090;
  line-height: 1.6;
}

.popular__card:nth-child(4) :deep(.base-button--outline) {
  color: #fff;
  border-color: #fff;
}

.plain-title {
  margin-bottom: 32px;
}

.summer-sale {
  position: relative;
  overflow: hidden;
  min-height: 448px;
  display: grid;
  place-items: center;
  background: #2e2e2e;
  color: #fff;
  text-align: center;
}

.summer-sale__content {
  position: relative;
  z-index: 1;
}

.summer-sale h2 {
  margin: 0;
  font-size: clamp(48px, 6vw, 72px);
  font-weight: 200;
}

.summer-sale h2 em {
  font-weight: 500;
  font-style: normal;
}

.summer-sale p {
  margin: 12px 0 32px;
  color: #a0a0a0;
}

.summer-sale :deep(.base-button--outline) {
  color: #fff;
  border-color: #fff;
}

.summer-sale__left,
.summer-sale__right {
  position: absolute;
  width: min(38vw, 470px);
  object-fit: contain;
  opacity: 0.9;
}

.summer-sale__left {
  left: 0;
  bottom: -20px;
}

.summer-sale__right {
  right: -80px;
  top: 20px;
}

@media (max-width: 1100px) {
  .hero__inner {
    grid-template-columns: 1fr 360px;
  }

  .categories__grid,
  .popular {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 840px) {
  .hero__inner,
  .promo-grid {
    grid-template-columns: 1fr;
  }

  .hero__inner {
    min-height: auto;
    padding-top: 60px;
    text-align: center;
  }

  .hero img {
    transform: none;
  }

  .promo-grid {
    grid-template-areas: none;
  }

  .promo {
    grid-area: auto !important;
    min-height: 220px;
    padding: 32px 24px;
  }

  .promo--macbook {
    padding-left: 24px;
  }

  .categories__grid,
  .popular {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 560px) {
  .categories__grid,
  .popular {
    grid-template-columns: 1fr;
  }

  .tabs {
    overflow-x: auto;
    white-space: nowrap;
  }
}
</style>
