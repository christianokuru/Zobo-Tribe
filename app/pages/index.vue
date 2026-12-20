<script setup lang="ts">
usePageSeo({
  title: 'Real zobo, made in Alberta',
  description: 'Small-batch hibiscus (zobo) drinks from Nisku, AB. Local delivery across Edmonton, subscribe & save, bundles and party packs.',
})
const { getBySlug, bestSellers } = useProducts()
const classic = getBySlug('sample-classic-zobo')!
const ginger = getBySlug('sample-ginger-kick')!

// TODO(client): swap for a live Instagram feed
const gallery = [
  { src: '/images/concept/lifestyle.webp', alt: 'ZoboTribe bottles and iced zobo on a linen table', cover: true },
  { src: '/images/concept/flatlay.webp', alt: 'Hibiscus, ginger, cloves, pineapple and mint beside a bottle', cover: true },
  { src: '/images/concept/sampler.webp', alt: 'ZoboTribe tasting sampler gift box', cover: false },
  { src: '/images/concept/dispenser.webp', alt: 'ZoboTribe event dispenser with iced zobo', cover: false },
]

const steps = [
  { title: 'Steep', text: 'Dried hibiscus petals slowly steeped for that deep ruby colour.' },
  { title: 'Infuse', text: 'Fresh ginger, fruit and spice added in small batches.' },
  { title: 'Chill & deliver', text: 'Bottled cold and brought to your door.' },
]
</script>

<template>
  <div class="container-page">
    <!-- Title row -->
    <div class="page-top flex flex-col gap-4 !pb-6">
      <div class="shrink-0">
        <p class="eyebrow">New · Made in Nisku, AB</p>
        <h1 class="mt-1 text-display-xl">Real zobo, made in Alberta.</h1>
      </div>
      <ProductCategoryPills />
    </div>

    <!-- Bento 1 -->
    <section aria-label="Featured" class="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:grid-rows-[280px_280px_280px] lg:gap-4">
      <!-- A: promo -->
      <UiBentoTile tone="mint" class="col-span-2 flex flex-col sm:flex-row sm:items-center">
        <div class="relative z-10 min-w-0 p-(--spacing-card) pb-0 sm:flex-1 sm:pb-(--spacing-card)">
          <h2 class="text-display-md sm:text-[32px] sm:leading-tight">Mix any 6,<br>save {{ PRICING.mixBundleDiscount * 100 }}%</h2>
          <NuxtLink to="/shop?category=single" class="mt-5 inline-flex min-h-11 items-center rounded-full bg-white/80 px-5 text-sm font-medium whitespace-nowrap backdrop-blur hover:bg-white">Get discount</NuxtLink>
        </div>
        <NuxtImg fit="inside" src="/images/concept/bundle6.webp" alt="ZoboTribe six-pack of assorted flavours" format="webp" width="600" height="600" sizes="xs:60vw sm:40vw lg:25vw" loading="eager" fetchpriority="high" class="-mb-6 h-40 w-auto max-w-[60%] shrink-0 self-end object-contain sm:h-60 sm:max-w-[45%] lg:h-72 mr-4" />
      </UiBentoTile>

      <!-- B, C: tall products -->
      <ProductCard class="lg:row-span-2" :product="classic" priority tall />
      <ProductCard class="lg:row-span-2" :product="ginger" priority tall />

      <!-- D: subscribe -->
      <UiBentoTile tone="butter" to="/products/sample-classic-zobo" label="Start a subscription" class="col-span-2 flex flex-col sm:flex-row sm:items-center">
        <div class="relative z-10 min-w-0 p-(--spacing-card) pb-0 sm:flex-1 sm:pb-(--spacing-card) pr-16 sm:pr-0">
          <h2 class="text-display-md sm:text-[32px] sm:leading-tight">Subscribe & save {{ PRICING.subscribeDiscount * 100 }}%</h2>
          <p class="mt-2 text-sm text-ink/70">Fresh zobo every 1, 2 or 4 weeks. Skip or pause anytime.</p>
        </div>
        <NuxtImg fit="inside" src="/images/concept/ginger.webp" alt="" format="webp" width="480" height="840" sizes="xs:60vw sm:40vw lg:25vw" loading="lazy" class="-mb-6 h-40 w-auto max-w-[60%] shrink-0 self-end object-contain sm:h-60 sm:max-w-[45%] lg:h-72" />
      </UiBentoTile>

      <!-- E: party packs -->
      <UiBentoTile tone="rose" class="col-span-2 flex min-h-64 flex-col items-center justify-end min-[400px]:col-span-1">
        <NuxtImg fit="inside" src="/images/concept/party24.webp" alt="" format="webp" width="720" height="600" sizes="50vw lg:20vw" loading="lazy" class="absolute inset-x-4 top-4 h-[68%] w-[calc(100%-2rem)] object-contain" />
        <NuxtLink to="/shop?category=party" class="relative z-10 mb-5 rounded-full bg-white/80 px-5 py-2.5 text-sm font-medium backdrop-blur hover:bg-white">Party packs</NuxtLink>
      </UiBentoTile>

      <!-- F: favourites -->
      <HomeFavouritesTile class="col-span-2 min-h-64 min-[400px]:col-span-1" />

      <!-- G: wholesale -->
      <UiBentoTile tone="white" to="/wholesale" label="Wholesale and events" class="col-span-2 flex flex-col sm:flex-row sm:items-center">
        <div class="relative z-10 min-w-0 p-(--spacing-card) pb-0 sm:flex-1 sm:pb-(--spacing-card) pr-16 sm:pr-0">
          <h2 class="text-display-md sm:text-[32px] sm:leading-tight">Bring zobo to the party</h2>
          <p class="mt-2 text-sm text-slate">Weddings, cafés, church & office events.</p>
        </div>
        <NuxtImg fit="inside" src="/images/concept/dispenser.webp" alt="" format="webp" width="720" height="580" sizes="xs:60vw sm:40vw lg:25vw" loading="lazy" class="-mb-6 h-40 w-auto max-w-[60%] shrink-0 self-end object-contain sm:h-60 sm:max-w-[45%] lg:h-72 mr-6" />
      </UiBentoTile>
    </section>

    <!-- Best sellers -->
    <section class="pt-12 lg:pt-(--spacing-section)" aria-labelledby="best-title">
      <div class="flex items-end justify-between gap-4">
        <h2 id="best-title" class="text-display-lg">Tribe favourites</h2>
        <NuxtLink to="/shop" class="text-sm text-link hover:underline">Shop all ›</NuxtLink>
      </div>
      <ProductGrid class="mt-6" :products="bestSellers" />
    </section>

    <!-- Bento 2: story, delivery, social proof -->
    <section class="grid grid-cols-1 gap-3 pt-12 md:grid-cols-2 lg:pt-(--spacing-section) lg:grid-cols-4 lg:gap-4" aria-label="About ZoboTribe">
      <UiBentoTile tone="white" class="p-(--spacing-card) lg:col-span-2">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-display-md sm:text-[32px] sm:leading-tight">From petal to bottle</h2>
          <UiPlaceholderNote label="Process copy TBC" />
        </div>
        <ol class="mt-6 grid gap-4 sm:grid-cols-3">
          <li v-for="(s, i) in steps" :key="s.title" class="rounded-2xl bg-mist p-4">
            <span class="font-display text-[28px] text-steel">0{{ i + 1 }}</span>
            <h3 class="mt-2 text-[17px]">{{ s.title }}</h3>
            <p class="mt-1 text-sm text-slate">{{ s.text }}</p>
          </li>
        </ol>
      </UiBentoTile>

      <UiBentoTile tone="ink" class="p-(--spacing-card) lg:col-span-2">
        <h2 class="text-display-md sm:text-[32px] sm:leading-tight">Do we deliver to you?</h2>
        <p class="mt-1 text-sm text-white/70">{{ DELIVERY_AREAS.join(' · ') }}</p>
        <div class="mt-5 rounded-2xl bg-white p-4 text-ink"><CartPostalCodeCheck /></div>
      </UiBentoTile>

      <UiBentoTile v-for="n in 3" :key="n" tone="white" class="border-2 border-dashed border-control p-6">
        <UIcon name="i-lucide-quote" class="size-6 text-steel" aria-hidden="true" />
        <p class="mt-3 text-[15px] text-slate italic">“Placeholder testimonial #{{ n }}. Replace with a genuine customer quote.”</p>
        <p class="mt-4 text-xs font-semibold text-slate">— Customer name</p>
        <UiPlaceholderNote class="mt-4" label="Real reviews needed" />
      </UiBentoTile>

      <UiBentoTile tone="white" class="p-4">
        <div class="flex items-center justify-between px-1">
          <h2 class="font-sans text-sm font-semibold">#ZoboTribe</h2>
          <UIcon name="i-simple-icons-instagram" class="size-4" aria-hidden="true" />
        </div>
        <!-- TODO(client): live Instagram feed -->
        <ul class="mt-3 grid grid-cols-2 gap-2">
          <li v-for="g in gallery" :key="g.src" class="aspect-square overflow-hidden rounded-xl" :class="g.cover ? 'bg-mist' : 'bg-white p-1'">
            <NuxtImg :src="g.src" :alt="g.alt" format="webp" width="300" height="300" :fit="g.cover ? 'cover' : 'inside'" loading="lazy" class="size-full" :class="g.cover ? 'object-cover' : 'object-contain'" />
          </li>
        </ul>
      </UiBentoTile>
    </section>

    <div class="h-12 lg:h-(--spacing-section)" />
  </div>
</template>
