<script setup lang="ts">
/** "Buy it" block: thumbnails switch between the bundles. */
const { getBySlug, products } = useProducts()
const picks = ['starter-6-pack', 'family-12-pack', 'tasting-sampler'].map(s => getBySlug(s)!).filter(Boolean)
const active = ref(0)
const pick = computed(() => picks[active.value]!)
const size = computed(() => pick.value.sizes[0]!)
const addToCart = useAddToCart()
</script>

<template>
  <section class="relative overflow-hidden bg-pop" aria-labelledby="pick-title">
    <div class="mx-auto max-w-6xl px-(--spacing-gutter) py-14 lg:px-12 lg:py-20">
      <div class="relative">
        <p class="text-outline pointer-events-none absolute -top-2 right-0 font-display text-[clamp(3rem,13vw,9rem)] leading-none font-bold select-none max-md:hidden" aria-hidden="true">ZOBO</p>
        <h2 id="pick-title" data-aos="fade-up" class="relative max-w-md text-[clamp(1.25rem,3vw,2rem)] md:pt-6">One sip and you’ll get why we’re a tribe.</h2>
      </div>

      <div class="mt-10 grid items-center gap-8 md:grid-cols-2">
        <div data-aos="fade-right" class="relative">
          <p class="text-outline pointer-events-none absolute -top-6 left-0 font-display text-[clamp(3rem,13vw,9rem)] leading-none font-bold select-none" aria-hidden="true">TRIBE</p>
          <!-- All three are rendered (and so prerendered by @nuxt/image); only the active one is visible -->
          <div class="relative h-72 sm:h-96">
            <NuxtImg
              v-for="(p, i) in picks" :key="p.id" :src="p.images[0]" :alt="i === active ? p.name : ''"
              fit="inside" format="webp" width="640" height="560" sizes="90vw md:45vw" loading="lazy"
              class="absolute inset-0 size-full object-contain drop-shadow-[0_20px_24px_rgba(61,11,30,0.25)] transition duration-300"
              :class="i === active ? 'opacity-100' : 'pointer-events-none translate-y-3 opacity-0'"
              :aria-hidden="i !== active"
            />
          </div>
        </div>

        <div data-aos="fade-left" data-aos-delay="100">
          <p class="max-w-sm text-sm text-ink/80">{{ pick.tagline }}</p>
          <h3 class="mt-6 font-sans text-base font-semibold normal-case">{{ pick.name }} <span class="font-normal text-ink/70">· {{ size.label }}</span></h3>
          <p class="mt-1 flex items-baseline gap-3">
            <span class="font-display text-4xl font-bold sm:text-5xl tracking-tight">{{ formatCAD(size.price) }}</span>
            <s v-if="size.compareAt" class="text-sm text-ink/70"><span class="sr-only">Was</span>{{ formatCAD(size.compareAt) }}</s>
            <span v-if="savingPct(size)" class="rounded-full bg-ink px-2.5 py-1 text-xs font-semibold text-white">Save {{ savingPct(size) }}%</span>
          </p>
          <div class="mt-4 flex gap-2">
            <NuxtLink :to="`/products/${pick.slug}`" class="pill-outline !min-h-10 text-xs font-medium uppercase">Shop now <UIcon name="i-lucide-chevron-right" class="size-4" aria-hidden="true" /></NuxtLink>
            <button type="button" class="grid size-10 place-items-center rounded-full ring-1 ring-ink transition hover:bg-white" :aria-label="`Add ${pick.name} to cart`" @click="addToCart({ product: pick })">
              <UIcon name="i-lucide-shopping-bag" class="size-4" aria-hidden="true" />
            </button>
          </div>
          <div class="mt-6 flex gap-3" role="group" aria-label="Choose a bundle">
            <button
              v-for="(p, i) in picks" :key="p.id" type="button"
              class="grid h-20 w-24 place-items-center rounded-xl bg-white/50 p-1.5 ring-1 transition"
              :class="i === active ? 'ring-2 ring-ink bg-white' : 'ring-ink/40 hover:ring-ink'"
              :aria-pressed="i === active" :aria-label="p.name"
              @click="active = i"
            >
              <NuxtImg :src="p.images[0]" alt="" fit="inside" format="webp" width="180" height="150" loading="lazy" class="max-h-full w-auto object-contain" />
            </button>
          </div>
        </div>
      </div>

      <div data-aos="fade-up" class="mt-14 grid gap-6 border-t border-ink/30 pt-8 text-sm md:grid-cols-[1fr_1fr_2fr]">
        <p class="font-medium">Bundles: save<br>up to {{ maxSavingPct(products) }}%.</p>
        <p class="font-medium">Subscribe and<br>save {{ pct(PRICING.subscribeDiscount) }}%.</p>
        <p class="font-display text-lg leading-snug font-semibold normal-case md:text-xl">Steeped slow, sweetened light and delivered cold. Zobo the way it’s meant to taste.</p>
      </div>
    </div>
  </section>
</template>
