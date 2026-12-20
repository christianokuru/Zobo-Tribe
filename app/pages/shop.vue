<script setup lang="ts">
import type { ProductCategory } from '~/types'
import type { SortKey } from '~/composables/useProducts'

usePageSeo({
  title: 'Shop zobo drinks',
  description: 'Single bottles, bundles and party packs of hibiscus zobo. Delivered across Edmonton or pickup in Nisku.',
})

type Filter = ProductCategory | 'all'
const route = useRoute()
const router = useRouter()
const { query, categoryLabels, products } = useProducts()
// Static HTML is prerendered without query params; read them after mount to avoid hydration mismatch.
const hydrated = useHydrated()

const filters: { value: Filter, label: string }[] = [
  { value: 'all', label: 'All' },
  ...(Object.entries(categoryLabels) as [ProductCategory, string][]).map(([value, label]) => ({ value, label })),
]
const sortItems: { value: SortKey, label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'name', label: 'Name A–Z' },
]

const isFilter = (v: unknown): v is Filter => typeof v === 'string' && filters.some(f => f.value === v)
const isSort = (v: unknown): v is SortKey => typeof v === 'string' && sortItems.some(s => s.value === v)

// URL is the source of truth → shareable, back-button friendly filters.
const category = computed<Filter>({
  get: () => (hydrated.value && isFilter(route.query.category) ? route.query.category : 'all'),
  set: v => router.replace({ query: { ...route.query, category: v === 'all' ? undefined : v } }),
})
const sort = computed<SortKey>({
  get: () => (hydrated.value && isSort(route.query.sort) ? route.query.sort : 'featured'),
  set: v => router.replace({ query: { ...route.query, sort: v === 'featured' ? undefined : v } }),
})

const list = computed(() => query(category.value, sort.value))
const countFor = (f: Filter) => (f === 'all' ? products.length : products.filter(p => p.category === f).length)
</script>

<template>
  <div class="container-page py-10 md:py-14">
    <UiSectionHeading as="h1" eyebrow="Shop" title="All our zobo" subtitle="Single bottles for the fridge, bundles for the week, party packs for the owambe." />

    <div class="sticky top-(--ui-header-height) z-30 -mx-(--spacing-gutter) mt-8 flex flex-col gap-3 border-b border-default bg-default/90 px-(--spacing-gutter) py-3 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
      <div role="radiogroup" aria-label="Filter by category" class="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
        <button
          v-for="f in filters"
          :key="f.value"
          type="button"
          role="radio"
          :aria-checked="category === f.value"
          class="shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition"
          :class="category === f.value ? 'border-hibiscus-800 bg-hibiscus-800 text-white' : 'border-cream-300 bg-white hover:border-hibiscus-400'"
          @click="category = f.value"
        >
          {{ f.label }} <span class="opacity-70">({{ countFor(f.value) }})</span>
        </button>
      </div>
      <div class="flex items-center gap-2">
        <label for="sort" class="text-sm text-muted">Sort</label>
        <USelect id="sort" v-model="sort" :items="sortItems" class="w-48" size="md" />
      </div>
    </div>

    <p class="sr-only" aria-live="polite">{{ list.length }} products shown</p>
    <ProductGrid class="mt-8" :products="list" :priority-count="4" />
  </div>
</template>
