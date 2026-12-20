<script setup lang="ts">
const { getBySlug } = useProducts()
const bundle = getBySlug('sample-starter-6-pack')!
const size = bundle.sizes[0]!
const addToCart = useAddToCart()
</script>

<template>
  <section class="section" aria-labelledby="bundle-title">
    <div class="container-page">
      <div class="grid overflow-hidden rounded-[2rem] bg-hibiscus-800 text-white md:grid-cols-2">
        <div class="grid place-items-center bg-cream-100 p-8"><NuxtImg format="webp" fit="inside" :src="bundle.images[0]" :alt="bundle.name" width="700" height="700" sizes="100vw md:50vw" loading="lazy" class="aspect-[4/3] w-full object-contain" /></div>
        <div class="flex flex-col justify-center gap-5 p-8 md:p-12">
          <p class="eyebrow !text-gold-300">Bundle & save</p>
          <h2 id="bundle-title" class="text-display-lg font-semibold">Mix any 6, save {{ PRICING.mixBundleDiscount * 100 }}%</h2>
          <p class="text-cream-100/85">
            Build your own six from any single bottles and the discount applies automatically in your cart. Or grab the ready-made Starter 6-Pack.
          </p>
          <p class="flex items-baseline gap-3">
            <span class="text-3xl font-semibold">{{ formatCAD(size.price) }}</span>
            <s v-if="size.compareAt" class="text-cream-200/70"><span class="sr-only">Was</span>{{ formatCAD(size.compareAt) }}</s>
          </p>
          <div class="flex flex-wrap gap-3">
            <UButton color="secondary" class="text-hibiscus-950" @click="addToCart({ product: bundle })">Add 6-pack to cart</UButton>
            <UButton to="/shop?category=single" variant="outline" class="bg-transparent text-white ring-white/50 hover:bg-white/10">Build my own</UButton>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
