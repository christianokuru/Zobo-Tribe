<script setup lang="ts">
usePageSeo({
  title: 'Real zobo, made in Alberta',
  description: 'Small-batch hibiscus (zobo) drinks from Nisku, AB. Local delivery across Edmonton, subscribe & save, bundles and party packs.',
})
const { getBySlug, bestSellers } = useProducts()
const classic = getBySlug('sample-classic-zobo')!
const ginger = getBySlug('sample-ginger-kick')!

const steps = [
  { title: 'Steep', text: 'Dried hibiscus petals slowly steeped for that deep ruby colour.' },
  { title: 'Infuse', text: 'Fresh ginger, fruit and spice added in small batches.' },
  { title: 'Chill & deliver', text: 'Bottled cold and brought to your door.' },
]
</script>

<template>
  <div class="container-page">
    <!-- Title row -->
    <div class="flex flex-col gap-4 py-4 lg:flex-row lg:items-end lg:justify-between lg:py-6">
      <div>
        <p class="eyebrow">New · Made in Nisku, AB</p>
        <h1 class="mt-1 text-display-xl">Real zobo, made in Alberta.</h1>
      </div>
      <ProductCategoryPills />
    </div>

    <!-- Bento 1 -->
    <section aria-label="Featured" class="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:grid-rows-[300px_300px_280px] lg:gap-4">
      <!-- A: promo -->
      <UiBentoTile tone="mint" class="col-span-2 flex min-h-56 items-center">
        <div class="relative z-10 max-w-[60%] p-(--spacing-card)">
          <h2 class="text-display-md sm:text-[32px] sm:leading-tight">Mix any 6,<br>save {{ PRICING.mixBundleDiscount * 100 }}%</h2>
          <NuxtLink to="/shop?category=single" class="mt-5 inline-flex rounded-full bg-white/80 px-5 py-2.5 text-sm font-medium backdrop-blur hover:bg-white">Get discount</NuxtLink>
        </div>
        <NuxtImg src="/images/products/bundle6-1.png" alt="Six assorted zobo bottles (placeholder)" format="webp" width="600" height="750" sizes="50vw lg:25vw" loading="eager" fetchpriority="high" class="absolute -right-4 -bottom-10 h-[120%] w-auto object-contain sm:right-4" />
      </UiBentoTile>

      <!-- B, C: tall products -->
      <ProductCard class="lg:row-span-2" :product="classic" priority tall />
      <ProductCard class="lg:row-span-2" :product="ginger" priority tall />

      <!-- D: subscribe -->
      <UiBentoTile tone="butter" to="/products/sample-classic-zobo" label="Start a subscription" class="col-span-2 flex min-h-56 items-center">
        <div class="relative z-10 max-w-[58%] p-(--spacing-card)">
          <h2 class="text-display-md sm:text-[32px] sm:leading-tight">Subscribe & save {{ PRICING.subscribeDiscount * 100 }}%</h2>
          <p class="mt-2 text-sm text-ink/70">Fresh zobo every 1, 2 or 4 weeks. Skip or pause anytime.</p>
        </div>
        <NuxtImg src="/images/site/hero.png" alt="" format="webp" width="700" height="700" sizes="50vw lg:25vw" loading="lazy" class="absolute -right-6 -bottom-8 h-[118%] w-auto object-contain" />
      </UiBentoTile>

      <!-- E: party packs -->
      <UiBentoTile tone="rose" class="flex min-h-64 flex-col items-center justify-end">
        <NuxtImg src="/images/products/party24-2.png" alt="" format="webp" width="600" height="750" sizes="50vw lg:20vw" loading="lazy" class="absolute inset-x-0 -top-4 mx-auto h-[85%] w-auto object-contain" />
        <NuxtLink to="/shop?category=party" class="relative z-10 mb-5 rounded-full bg-white/80 px-5 py-2.5 text-sm font-medium backdrop-blur hover:bg-white">Party packs</NuxtLink>
      </UiBentoTile>

      <!-- F: favourites -->
      <HomeFavouritesTile class="min-h-64" />

      <!-- G: wholesale -->
      <UiBentoTile tone="white" to="/wholesale" label="Wholesale and events" class="col-span-2 flex min-h-56 items-center">
        <div class="relative z-10 max-w-[60%] p-(--spacing-card)">
          <h2 class="text-display-md sm:text-[32px] sm:leading-tight">Bring zobo to the party</h2>
          <p class="mt-2 text-sm text-slate">Weddings, cafés, church & office events.</p>
        </div>
        <NuxtImg src="/images/products/dispenser-1.png" alt="" format="webp" width="600" height="750" sizes="50vw lg:25vw" loading="lazy" class="absolute right-2 -bottom-6 h-[115%] w-auto object-contain" />
      </UiBentoTile>
    </section>

    <!-- Best sellers -->
    <section class="pt-(--spacing-section)" aria-labelledby="best-title">
      <div class="flex items-end justify-between gap-4">
        <h2 id="best-title" class="text-display-lg">Tribe favourites</h2>
        <NuxtLink to="/shop" class="text-sm text-link hover:underline">Shop all ›</NuxtLink>
      </div>
      <ProductGrid class="mt-6" :products="bestSellers" />
    </section>

    <!-- Bento 2: story, delivery, social proof -->
    <section class="grid grid-cols-1 gap-3 pt-(--spacing-section) md:grid-cols-2 lg:grid-cols-4 lg:gap-4" aria-label="About ZoboTribe">
      <UiBentoTile tone="white" class="p-(--spacing-card) lg:col-span-2">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-display-md">From petal to bottle</h2>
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
        <h2 class="text-display-md">Do we deliver to you?</h2>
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
          <li v-for="n in 4" :key="n" class="aspect-square overflow-hidden rounded-xl bg-mist">
            <NuxtImg :src="`/images/site/gallery-${n}.jpg`" alt="Instagram post placeholder" format="webp" width="300" height="300" loading="lazy" class="size-full object-cover" />
          </li>
        </ul>
      </UiBentoTile>
    </section>

    <div class="h-(--spacing-section)" />
  </div>
</template>
