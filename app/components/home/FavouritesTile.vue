<script setup lang="ts">
/** Mini carousel of hearted products (falls back to best sellers). */
const favs = useFavouritesStore()
const hydrated = useHydrated()
const { products, bestSellers } = useProducts()
const list = computed(() => {
  const hearted = hydrated.value ? products.filter(p => favs.has(p.id)) : []
  return hearted.length ? hearted : bestSellers.value
})
const page = ref(0)
const pages = computed(() => Math.max(1, Math.ceil(list.value.length / 2)))
const visible = computed(() => list.value.slice(page.value * 2, page.value * 2 + 2))
watch(pages, (n) => { if (page.value >= n) page.value = 0 })
const go = (d: number) => { page.value = (page.value + d + pages.value) % pages.value }
</script>

<template>
  <UiBentoTile tone="white" class="flex flex-col p-3">
    <div class="flex items-center justify-between rounded-full bg-tint-rose py-0.5 pr-0.5 pl-4">
      <h2 class="font-sans text-sm font-semibold">Favourites</h2>
      <div class="flex">
        <UButton icon="i-lucide-chevron-left" color="neutral" variant="ghost" size="md" class="size-10 justify-center" aria-label="Previous favourites" @click="go(-1)" />
        <UButton icon="i-lucide-chevron-right" color="neutral" variant="ghost" size="md" class="size-10 justify-center" aria-label="Next favourites" @click="go(1)" />
      </div>
    </div>
    <ul class="mt-3 grid flex-1 grid-cols-2 gap-2" aria-live="polite">
      <li v-for="p in visible" :key="p.id" class="flex items-center justify-center rounded-2xl bg-mist p-2">
        <NuxtLink :to="`/products/${p.slug}`" :aria-label="p.name">
          <NuxtImg fit="inside" :src="p.images[0]" alt="" format="webp" width="160" height="200" loading="lazy" class="max-h-28 w-auto object-contain lg:max-h-32" />
        </NuxtLink>
      </li>
    </ul>
    <div class="mt-3 flex items-center justify-between px-1">
      <p class="text-[11px] text-slate">{{ hydrated && favs.ids.length ? `${favs.ids.length} saved` : 'Tap ♡ to save' }}</p>
      <NuxtLink to="/shop" class="pill-outline px-4 text-xs">See all</NuxtLink>
    </div>
  </UiBentoTile>
</template>
