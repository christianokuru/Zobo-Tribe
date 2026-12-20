<script setup lang="ts">
/** "All / Single / Bundles / Party" pills. Links → /shop?category=… (URL is the filter state). */
const route = useRoute()
const hydrated = useHydrated()
const { categoryLabels } = useProducts()
const items = [
  { value: 'all', label: 'All', icon: 'i-lucide-layout-grid' },
  { value: 'single', label: categoryLabels.single, icon: 'i-lucide-cup-soda' },
  { value: 'bundle', label: categoryLabels.bundle, icon: 'i-lucide-package' },
  { value: 'party', label: categoryLabels.party, icon: 'i-lucide-party-popper' },
] as const
const active = computed(() => {
  if (!route.path.startsWith('/shop')) return null
  return (hydrated.value && typeof route.query.category === 'string' ? route.query.category : 'all')
})
</script>

<template>
  <!-- Edge fade signals the row scrolls on small screens; pills sit under the H1 so they fit on desktop (UI-28) -->
  <nav aria-label="Product categories" class="-mx-1 overflow-x-auto px-1 pb-2 max-lg:[mask-image:linear-gradient(to_right,#000_calc(100%-2.5rem),transparent)]">
    <ul class="flex gap-2 max-lg:pr-10">
      <li v-for="i in items" :key="i.value">
        <NuxtLink
          :to="{ path: '/shop', query: i.value === 'all' ? {} : { category: i.value } }"
          class="relative flex min-h-10 shrink-0 items-center gap-2 rounded-full px-3.5 text-[13px] whitespace-nowrap sm:min-h-11 sm:px-4 sm:text-sm transition"
          :class="active === i.value ? 'bg-white font-medium text-ink ring-1 ring-control' : 'bg-white/60 text-slate hover:bg-white hover:text-ink'"
          :aria-current="active === i.value ? 'page' : undefined"
        >
          <UIcon :name="i.icon" class="size-4" aria-hidden="true" />{{ i.label }}
          <span v-if="active === i.value" class="absolute -bottom-2 left-1/2 h-1 w-5 -translate-x-1/2 rounded-full bg-action" aria-hidden="true" />
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>
