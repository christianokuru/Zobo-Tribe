<script setup lang="ts">
import type { PurchaseType, SubscriptionFrequency } from '~/types'

const route = useRoute()
const { getBySlug, related, categoryLabels } = useProducts()
const product = getBySlug(String(route.params.slug))
if (!product) throw createError({ statusCode: 404, statusMessage: 'Product not found', fatal: true })

const sizeId = ref(product.sizes[0]!.id)
const flavourId = ref(product.flavours[0]!.id)
const qty = ref(1)
const purchase = ref<PurchaseType>('once')
const frequency = ref<SubscriptionFrequency>(2)

const size = computed(() => product.sizes.find(s => s.id === sizeId.value)!)
const unitPrice = computed(() => size.value.price)
const linePrice = computed(() =>
  Math.round(unitPrice.value * qty.value * (purchase.value === 'subscribe' ? 1 - PRICING.subscribeDiscount : 1)),
)
const relatedProducts = related(product)
const addToCart = useAddToCart()

function add() {
  addToCart({ product: product!, sizeId: sizeId.value, flavourId: flavourId.value, qty: qty.value, purchase: purchase.value, frequency: frequency.value })
}

const config = useRuntimeConfig()
usePageSeo({ title: product.name, description: `${product.tagline}. ${product.description}`.slice(0, 160), image: product.images[0] })
useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.description,
      image: product.images.map(i => new URL(i, config.public.siteUrl).toString()),
      brand: { '@type': 'Brand', name: 'ZoboTribe' },
      offers: product.sizes.map(s => ({ '@type': 'Offer', priceCurrency: 'CAD', price: (s.price / 100).toFixed(2), name: s.label, availability: 'https://schema.org/InStock' })),
    }),
  }],
})
</script>

<template>
  <div v-if="product" class="pb-20 md:pb-0">
    <div class="container-page pt-2 pb-10 lg:pt-6 lg:pb-14">
      <!-- Phones: one back link instead of a truncated breadcrumb (UI-27) -->
      <NuxtLink :to="`/shop?category=${product.category}`" class="mb-2 inline-flex min-h-11 items-center gap-1 text-sm text-slate hover:text-ink sm:hidden">
        <UIcon name="i-lucide-chevron-left" class="size-4" aria-hidden="true" />{{ categoryLabels[product.category] }}
      </NuxtLink>
      <UBreadcrumb
        class="mb-6 hidden sm:flex"
        :items="[{ label: 'Shop', to: '/shop' }, { label: categoryLabels[product.category], to: `/shop?category=${product.category}` }, { label: product.name }]"
      />
      <div class="grid gap-6 md:grid-cols-2 md:gap-12">
        <ProductGallery :images="product.images" :alt="product.name" />

        <div class="space-y-6">
          <div>
            <div class="mb-3 flex flex-wrap gap-2">
              <UBadge v-if="product.badge" color="neutral" variant="subtle">{{ product.badge }}</UBadge>
              <UBadge color="neutral" variant="outline">Sample product</UBadge>
            </div>
            <h1 class="text-display-xl font-semibold text-highlighted">{{ product.name }}</h1>
            <p class="mt-2 text-lg text-muted">{{ product.tagline }}</p>
            <UiPriceTag class="mt-4" :price="unitPrice" :compare-at="size.compareAt" size="lg" />
          </div>

          <p class="text-default">{{ product.description }}</p>

          <UiOptionPills v-if="product.sizes.length > 1" v-model="sizeId" legend="Size" name="size" :options="product.sizes" />
          <UiOptionPills v-if="product.flavours.length > 1" v-model="flavourId" legend="Flavour" name="flavour" :options="product.flavours" />

          <ProductPurchaseOptions v-if="product.subscribable" v-model:purchase="purchase" v-model:frequency="frequency" :unit-price="unitPrice" />

          <div class="flex items-end gap-3">
            <UFormField label="Quantity" name="qty">
              <UInputNumber v-model="qty" :min="1" :max="50" class="w-32" size="xl" />
            </UFormField>
            <UButton size="xl" class="flex-1 justify-center" icon="i-lucide-shopping-bag" @click="add">
              Add to cart · {{ formatCAD(linePrice) }}
            </UButton>
          </div>

          <ul class="grid grid-cols-3 gap-2 text-center text-xs text-muted">
            <li class="rounded-xl bg-white p-3"><UIcon name="i-lucide-truck" class="mx-auto mb-1 size-5 text-ink" aria-hidden="true" />Local delivery</li>
            <li class="rounded-xl bg-white p-3"><UIcon name="i-lucide-store" class="mx-auto mb-1 size-5 text-ink" aria-hidden="true" />Nisku pickup</li>
            <li class="rounded-xl bg-white p-3"><UIcon name="i-lucide-snowflake" class="mx-auto mb-1 size-5 text-ink" aria-hidden="true" />Delivered chilled</li>
          </ul>

          <UAccordion
            type="multiple"
            :default-value="['0']"
            :items="[
              { label: 'Ingredients', icon: 'i-lucide-leaf', slot: 'ingredients' as const },
              { label: 'Storage & serving', icon: 'i-lucide-refrigerator', content: product.storage },
            ]"
          >
            <template #ingredients-body>
              <p>{{ product.ingredients.join(', ') }}.</p>
              <p class="mt-2 text-xs text-muted">Sample ingredient list — final ingredients, allergens and nutrition facts to be supplied by ZoboTribe.</p>
            </template>
          </UAccordion>
        </div>
      </div>
    </div>

    <section class="container-page pb-12 lg:pb-(--spacing-section)" aria-labelledby="related-title">
      <div>
        <h2 id="related-title" class="text-display-lg">You might also like</h2>
        <ProductGrid class="mt-8" :products="relatedProducts" />
      </div>
    </section>

    <!-- Mobile sticky add-to-cart (replaces the bottom nav on product pages, UI-12) -->
    <div class="pb-safe fixed inset-x-0 bottom-0 z-30 border-t border-default bg-white/95 p-3 backdrop-blur md:hidden">
      <UButton block icon="i-lucide-shopping-bag" @click="add">Add to cart · {{ formatCAD(linePrice) }}</UButton>
    </div>
  </div>
</template>
