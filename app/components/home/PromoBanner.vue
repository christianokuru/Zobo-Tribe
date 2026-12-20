<script setup lang="ts">
const { products } = useProducts()
const upTo = maxSavingPct(products)
</script>

<template>
  <section class="bg-wine px-(--spacing-gutter) py-12 lg:py-16" aria-labelledby="promo-title">
    <div data-aos="zoom-in" class="relative mx-auto grid max-w-5xl items-center overflow-hidden rounded-[28px] bg-pop md:grid-cols-[1.3fr_1fr]">
      <div class="pointer-events-none absolute -bottom-24 -left-16 size-72 rounded-full border-[18px] border-white/25" aria-hidden="true" />
      <div class="pointer-events-none absolute -top-20 -right-10 size-80 rounded-full border-[18px] border-white/25" aria-hidden="true" />
      <div class="relative p-7 sm:p-10">
        <p class="eyebrow !text-ink/70">Bundle & save</p>
        <h2 id="promo-title" class="mt-3 text-[clamp(1.375rem,3.5vw,2.25rem)] normal-case">Save up to {{ upTo }}% on bundles</h2>
        <p class="mt-3 text-sm text-ink/80">Plus free local delivery on orders over {{ formatCAD(PRICING.freeDeliveryThreshold).replace('.00', '') }}.</p>
        <NuxtLink to="/shop?category=bundle" class="pill-outline mt-6 !min-h-10 text-xs font-medium uppercase">Shop now <UIcon name="i-lucide-chevron-right" class="size-4" aria-hidden="true" /></NuxtLink>
      </div>
      <div class="relative h-56 md:h-full md:min-h-72" aria-hidden="true">
        <NuxtImg src="/images/concept/ginger.webp" alt="" fit="inside" format="webp" width="300" height="520" loading="lazy" class="absolute bottom-[-12%] left-[12%] h-[105%] w-auto -rotate-12 object-contain" />
        <NuxtImg src="/images/concept/pineapple.webp" alt="" fit="inside" format="webp" width="300" height="520" loading="lazy" class="absolute bottom-[-20%] left-[45%] h-[105%] w-auto rotate-6 object-contain" />
      </div>
    </div>
  </section>
</template>
