<script setup lang="ts">
import type { Product } from '~/types'

const props = withDefaults(defineProps<{ product: Product, priority?: boolean }>(), { priority: false })
const addToCart = useAddToCart()
const minPrice = computed(() => fromPrice(props.product))
const compareAt = computed(() => props.product.sizes.find(s => s.price === minPrice.value)?.compareAt)
const to = computed(() => `/products/${props.product.slug}`)
</script>

<template>
  <article class="group relative flex flex-col overflow-hidden rounded-(--radius-card) bg-white shadow-(--shadow-soft) transition hover:-translate-y-0.5 hover:shadow-(--shadow-lift)">
    <NuxtLink :to="to" class="relative block aspect-[4/5] overflow-hidden bg-cream-100" tabindex="-1" aria-hidden="true">
      <NuxtImg
        format="webp"
        fit="inside"
        :src="product.images[0]"
        :alt="product.name"
        width="600"
        height="750"
        sizes="50vw md:33vw lg:25vw"
        :loading="priority ? 'eager' : 'lazy'"
        :fetchpriority="priority ? 'high' : 'auto'"
        class="size-full object-contain p-4 transition duration-500 group-hover:scale-[1.03]"
      />
      <UBadge v-if="product.badge" color="secondary" class="absolute top-3 left-3 text-hibiscus-950">{{ product.badge }}</UBadge>
    </NuxtLink>
    <div class="flex flex-1 flex-col gap-1 p-3 sm:p-4">
      <h3 class="font-display text-base font-semibold leading-snug text-highlighted sm:text-lg">
        <NuxtLink :to="to" class="after:absolute after:inset-0 focus-visible:outline-none">{{ product.name }}</NuxtLink>
      </h3>
      <p class="line-clamp-1 text-xs text-muted sm:text-sm">{{ product.tagline }}</p>
      <div class="mt-auto flex items-center justify-between gap-2 pt-3">
        <UiPriceTag :price="minPrice" :compare-at="compareAt" :from="product.sizes.length > 1" />
        <UButton
          class="relative z-10"
          size="sm"
          icon="i-lucide-plus"
          :aria-label="`Quick add ${product.name} to cart`"
          @click="addToCart({ product })"
        >
          <span class="hidden sm:inline">Add</span>
        </UButton>
      </div>
    </div>
  </article>
</template>
