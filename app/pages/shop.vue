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
const { query, categoryLabels } = useProducts()
// Static HTML is prerendered without query params; read them after mount to avoid hydration mismatch.
const hydrated = useHydrated()

const sortItems: { value: SortKey, label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'name', label: 'Name A–Z' },
]
const isFilter = (v: unknown): v is Filter => v === 'all' || (typeof v === 'string' && v in categoryLabels)
const isSort = (v: unknown): v is SortKey => typeof v === 'string' && sortItems.some(s => s.value === v)

// URL is the source of truth → shareable, back-button friendly filters.
const category = computed<Filter>(() => (hydrated.value && isFilter(route.query.category) ? route.query.category : 'all'))
const sort = computed<SortKey>({
  get: () => (hydrated.value && isSort(route.query.sort) ? route.query.sort : 'featured'),
  set: v => router.replace({ query: { ...route.query, sort: v === 'featured' ? undefined : v } }),
})
const list = computed(() => query(category.value, sort.value))
const title = computed(() => (category.value === 'all' ? 'Shop all' : categoryLabels[category.value]))
</script>

<template>
  <div class="container-page">
    <div class="page-top flex flex-col gap-4 !pb-6 lg:flex-row lg:items-center lg:justify-between">
      <h1 class="text-display-xl">{{ title }}</h1>
      <ProductCategoryPills class="lg:order-none" />
      <div class="flex items-center gap-2">
        <label for="sort" class="sr-only">Sort products</label>
        <USelect id="sort" v-model="sort" :items="sortItems" icon="i-lucide-sliders-horizontal" class="w-52" size="xl" :ui="{ base: 'rounded-full bg-white ring-0' }" />
      </div>
    </div>
    <p class="sr-only" aria-live="polite">{{ list.length }} products shown</p>
    <h2 class="sr-only">Products</h2>
    <ProductGrid class="mt-2" :products="list" :priority-count="4" />
    <div class="h-12 lg:h-(--spacing-section)" />
  </div>
</template>
