<script setup lang="ts">
import { LEGACY_SLUG_PREFIX } from '~/data/products'
import type { PurchaseType, SubscriptionFrequency } from '~/types'

const route = useRoute()
const { getBySlug, related, categoryLabels } = useProducts()
const slug = String(route.params.slug)
// Old pre-launch URLs (/products/sample-…) → clean slug. The Worker also answers these with a 301.
const legacy = slug.startsWith(LEGACY_SLUG_PREFIX) ? getBySlug(slug.slice(LEGACY_SLUG_PREFIX.length)) : undefined
if (legacy) await navigateTo(`/products/${legacy.slug}`, { redirectCode: 301, replace: true })
const product = legacy ?? getBySlug(slug)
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
const displayName = product.name
const badge = productBadge(product)
const subUnit = computed(() => Math.round(unitPrice.value * (1 - PRICING.subscribeDiscount)))

// Native share sheet on phones; copy link elsewhere.
const toast = useToast()
async function share() {
  const data = { title: `${displayName} · ZoboTribe`, url: location.href }
  try {
    if (navigator.share) await navigator.share(data)
    else { await navigator.clipboard.writeText(data.url); toast.add({ title: 'Link copied', icon: 'i-lucide-link', color: 'primary' }) }
  }
  catch { /* user closed the share sheet */ }
}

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
  <div v-if="product">
    <div class="container-page pb-10 lg:pt-6 lg:pb-14">
      <UBreadcrumb
        class="mb-6 hidden md:flex"
        :items="[{ label: 'Shop', to: '/shop' }, { label: categoryLabels[product.category], to: `/shop?category=${product.category}` }, { label: product.name }]"
      />
      <div class="grid md:grid-cols-2 md:gap-12">
        <ProductGallery :images="product.images" :alt="displayName" :tint="product.tint">
          <!-- Overlay controls on the stage -->
          <NuxtLink :to="`/shop?category=${product.category}`" class="absolute top-3 left-3 grid size-10 place-items-center rounded-full bg-white/80 backdrop-blur md:hidden" :aria-label="`Back to ${categoryLabels[product.category]}`">
            <UIcon name="i-lucide-arrow-left" class="size-5" aria-hidden="true" />
          </NuxtLink>
          <div class="absolute top-3 right-3 flex gap-2">
            <button type="button" class="grid size-10 place-items-center rounded-full bg-white/80 backdrop-blur" aria-label="Share this product" @click="share">
              <UIcon name="i-lucide-share-2" class="size-4" aria-hidden="true" />
            </button>
            <ProductFavouriteButton :product-id="product.id" :name="displayName" />
          </div>
          <div class="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
            <span v-if="badge" class="rounded-full bg-ink px-2.5 py-1 text-[11px] font-semibold text-white">{{ badge }}</span>
          </div>
        </ProductGallery>

        <div class="space-y-6 pt-5 md:pt-0">
          <div>
            <p class="eyebrow">{{ categoryLabels[product.category] }}</p>
            <div class="mt-1 flex items-start justify-between gap-4">
              <h1 class="text-[clamp(1.5rem,6vw,2.75rem)]">{{ displayName }}</h1>
              <p class="shrink-0 pt-1 text-right">
                <span class="block font-display text-xl font-bold sm:text-2xl">{{ formatCAD(unitPrice) }}</span>
                <s v-if="size.compareAt" class="text-xs text-slate"><span class="sr-only">Was</span>{{ formatCAD(size.compareAt) }}</s>
                <span v-if="savingPct(size)" class="block text-xs font-semibold text-pop-strong">Save {{ savingPct(size) }}%</span>
              </p>
            </div>
            <p class="mt-1 text-sm text-slate sm:text-base">{{ product.tagline }}</p>
            <p v-if="product.subscribable" class="mt-2 inline-flex items-center gap-1.5 rounded-full bg-pop/60 px-3 py-1 text-xs font-medium">
              <UIcon name="i-lucide-repeat" class="size-3.5" aria-hidden="true" />{{ formatCAD(subUnit) }} when you subscribe
            </p>
          </div>

          <UiOptionPills v-if="product.sizes.length > 1" v-model="sizeId" legend="Size" name="size" :options="product.sizes">
            <template #default="{ option }">{{ option.label }} <span class="opacity-70">· {{ formatCAD(option.price) }}</span></template>
          </UiOptionPills>
          <UiOptionPills v-if="product.flavours.length > 1" v-model="flavourId" legend="Flavour" name="flavour" :options="product.flavours" />

          <ProductPurchaseOptions v-if="product.subscribable" v-model:purchase="purchase" v-model:frequency="frequency" :unit-price="unitPrice" />

          <!-- Desktop CTA (phones use the sticky bar) -->
          <div class="hidden items-center gap-3 md:flex">
            <ProductQtyStepper v-model="qty" />
            <button type="button" class="pill-dark min-h-12 flex-1 justify-center text-base" @click="add">
              <UIcon name="i-lucide-shopping-bag" class="size-5" aria-hidden="true" />Add to cart · {{ formatCAD(linePrice) }}
            </button>
          </div>

          <ProductFreeDeliveryNudge :adding="linePrice" />

          <ul class="grid grid-cols-3 divide-x divide-hairline rounded-2xl text-center text-xs ring-1 ring-hairline">
            <li class="flex flex-col items-center gap-1.5 px-2 py-3"><UIcon name="i-lucide-truck" class="size-5" aria-hidden="true" />Local delivery</li>
            <li class="flex flex-col items-center gap-1.5 px-2 py-3"><UIcon name="i-lucide-store" class="size-5" aria-hidden="true" />Nisku pickup</li>
            <li class="flex flex-col items-center gap-1.5 px-2 py-3"><UIcon name="i-lucide-snowflake" class="size-5" aria-hidden="true" />Delivered chilled</li>
          </ul>

          <div data-aos="fade-up">
            <h2 class="text-base sm:text-lg">About this zobo</h2>
            <p class="mt-2 text-sm leading-relaxed">{{ product.description }}</p>
          </div>

          <UAccordion
            type="multiple"
            :items="[
              { label: 'Ingredients', icon: 'i-lucide-leaf', slot: 'ingredients' as const },
              { label: 'Storage & serving', icon: 'i-lucide-refrigerator', content: product.storage },
            ]"
          >
            <template #ingredients-body>
              <p>{{ product.ingredients.join(', ') }}.</p>
            </template>
          </UAccordion>
        </div>
      </div>
    </div>

    <section class="container-page pb-4 lg:pb-(--spacing-section)" aria-labelledby="related-title">
      <h2 id="related-title" class="text-xl sm:text-2xl lg:text-display-lg">You might also like</h2>
      <!-- Phones: swipe row; md+: grid -->
      <ul class="-mx-(--spacing-gutter) mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-(--spacing-gutter) px-(--spacing-gutter) pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 xl:grid-cols-4">
        <li v-for="(p, i) in relatedProducts" :key="p.id" data-aos="fade-up" :data-aos-delay="i * 50" class="w-[46%] shrink-0 snap-start md:w-auto">
          <ProductCard :product="p" />
        </li>
      </ul>
    </section>

    <!-- Mobile sticky buy bar: quantity + one CTA with the live total -->
    <div class="pb-safe fixed inset-x-0 bottom-0 z-30 border-t border-hairline bg-mist/95 backdrop-blur md:hidden">
      <div class="flex items-center gap-2 px-3 py-2.5">
        <ProductQtyStepper v-model="qty" />
        <button type="button" class="pill-dark !min-h-11 flex-1 justify-center" @click="add">
          <UIcon name="i-lucide-shopping-bag" class="size-4" aria-hidden="true" />Add · {{ formatCAD(linePrice) }}
        </button>
      </div>
    </div>
  </div>
</template>
