<script setup lang="ts">
const { products } = useProducts()
const singles = products.filter(p => p.category === 'single')
</script>

<template>
  <section class="bg-wine text-white" aria-labelledby="band-title">
    <div class="mx-auto grid max-w-6xl px-(--spacing-gutter) py-8 md:grid-cols-3 lg:px-12 lg:py-10">
      <div class="grid border-y border-white/30 md:col-span-3 md:grid-cols-3">
        <h2 id="band-title" data-aos="fade-up" class="flex items-center py-6 text-xl sm:text-2xl md:border-r md:border-white/30 md:pr-6 lg:text-[28px]">{{ singles.length }} ways<br class="max-md:hidden"> to zobo</h2>
        <p data-aos="fade-up" data-aos-delay="100" class="border-white/30 py-6 text-sm leading-relaxed text-white/80 max-md:border-t md:border-r md:px-8 md:text-center">
          Classic hibiscus, a ginger kick, pineapple and a mint-lime cooler. Pick a favourite, or save up to {{ maxSavingPct(products) }}% with a bundle.
        </p>
        <div data-aos="fade-up" data-aos-delay="200" class="flex items-center gap-4 border-white/30 py-6 max-md:border-t md:justify-end md:pl-8">
          <ul class="flex -space-x-2">
            <!-- Each flavour gets its own bottle, cropped to the label + garnish, on its own colour -->
            <li v-for="p in singles" :key="p.id" class="relative size-14 overflow-hidden rounded-full ring-2 ring-wine" :style="{ backgroundColor: `color-mix(in srgb, ${flavourSwatch(p.flavours[0]!.id)} 40%, white)` }" :title="p.name">
              <NuxtLink :to="`/products/${p.slug}`" :aria-label="p.name" class="absolute inset-0">
                <NuxtImg :src="p.images[0]" alt="" fit="inside" format="webp" width="120" height="200" loading="lazy" class="absolute -bottom-1 left-1/2 h-[170%] w-auto max-w-none -translate-x-1/2 object-contain" />
              </NuxtLink>
            </li>
          </ul>
          <p class="text-xs leading-tight text-white/80"><span class="block rounded-full font-display text-lg font-bold text-white ring-1 ring-white/60 px-2.5 w-fit">{{ singles.length }}</span>flavours, made fresh</p>
        </div>
      </div>
    </div>
  </section>
</template>
