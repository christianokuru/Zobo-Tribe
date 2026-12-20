<script setup lang="ts">
const { products } = useProducts()
const singles = products.filter(p => p.category === 'single').slice(0, 4)
const addToCart = useAddToCart()
</script>

<template>
  <section class="mx-auto max-w-6xl px-(--spacing-gutter) py-14 lg:px-12 lg:py-20" aria-labelledby="popular-title">
    <div data-aos="fade-up" class="flex flex-wrap items-center justify-between gap-4">
      <h2 id="popular-title" class="text-xl sm:text-2xl lg:text-3xl">Popular zobo flavours</h2>
      <NuxtLink to="/shop?category=single" class="pill-pop !min-h-10 !px-4 text-xs">View flavours <UIcon name="i-lucide-chevron-right" class="size-4" aria-hidden="true" /></NuxtLink>
    </div>
    <ul class="mt-8 grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-4 lg:gap-x-5">
      <li v-for="(p, i) in singles" :key="p.id" data-aos="fade-up" :data-aos-delay="i * 50" class="group relative">
        <div class="card-outline relative aspect-[4/5] overflow-hidden bg-white/30">
          <NuxtImg :src="p.images[0]" :alt="p.name.replace('Sample ', '')" fit="inside" format="webp" width="400" height="500" sizes="45vw md:22vw" loading="lazy" class="absolute inset-x-0 top-8 bottom-3 mx-auto h-[calc(100%-2.75rem)] w-auto object-contain transition duration-500 group-hover:-translate-y-1 group-hover:-rotate-3" />
          <ProductFavouriteButton class="absolute top-2 right-2 z-10" :product-id="p.id" :name="p.name" />
        </div>
        <h3 class="mt-3 text-center font-sans text-xs font-semibold tracking-[0.08em]">
          <NuxtLink :to="`/products/${p.slug}`" class="after:absolute after:inset-0 after:rounded-(--radius-card)">{{ p.name.replace('Sample ', '') }}</NuxtLink>
        </h3>
        <div class="mt-2 flex justify-center">
          <button type="button" class="relative z-10 inline-flex min-h-10 items-center gap-1 rounded-full px-3 text-xs font-medium ring-1 ring-ink transition hover:bg-pop" :aria-label="`Add ${p.name} to cart, from ${formatCAD(fromPrice(p))}`" @click="addToCart({ product: p })">
            <UIcon name="i-lucide-plus" class="size-3.5" aria-hidden="true" />{{ formatCAD(fromPrice(p)) }}
          </button>
        </div>
      </li>
    </ul>
  </section>
</template>
