<script setup lang="ts">
import type { Product } from '~/types'

const props = withDefaults(defineProps<{ product: Product, priority?: boolean, tall?: boolean }>(), { priority: false, tall: false })
const addToCart = useAddToCart()
const { categoryLabels } = useProducts()
const minPrice = computed(() => fromPrice(props.product))
const compareAt = computed(() => props.product.sizes.find(s => s.price === minPrice.value)?.compareAt)
const to = computed(() => `/products/${props.product.slug}`)
const saving = computed(() => savingPct(props.product.sizes[0]!))
const kicker = computed(() => productBadge(props.product) ?? categoryLabels[props.product.category])
</script>

<template>
  <article class="bento group flex h-full flex-col bg-white/50 p-4 ring-1 ring-ink/70 sm:p-5">
    <div class="flex items-start justify-between">
      <ul class="flex gap-1.5" aria-label="Flavours">
        <li
          v-for="f in product.flavours.slice(0, 4)"
          :key="f.id"
          class="size-3.5 rounded-full ring-2 ring-white outline outline-control"
          :style="{ backgroundColor: flavourSwatch(f.id) }"
          :title="f.label"
        ><span class="sr-only">{{ f.label }}</span></li>
      </ul>
      <ProductFavouriteButton class="relative z-10" :product-id="product.id" :name="product.name" />
    </div>

    <NuxtLink :to="to" class="relative -mx-2 my-2 flex flex-1 items-center justify-center" tabindex="-1" aria-hidden="true">
      <NuxtImg fit="inside"
        :src="product.images[0]"
        alt=""
        format="webp"
        width="600"
        height="750"
        sizes="50vw md:33vw lg:20vw"
        :loading="priority ? 'eager' : 'lazy'"
        :fetchpriority="priority ? 'high' : 'auto'"
        class="w-full object-contain transition duration-500 group-hover:-translate-y-1 group-hover:scale-[1.03]"
        :class="tall ? 'aspect-[4/5] max-h-[440px]' : 'aspect-[4/5]'"
      />
    </NuxtLink>

    <div class="flex flex-col gap-2 min-[400px]:flex-row min-[400px]:items-end min-[400px]:justify-between">
      <div class="min-w-0">
        <p class="text-[11px]" :class="saving ? 'font-semibold text-pop-strong' : 'text-slate'">{{ kicker }}</p>
        <h3 class="mt-0.5 line-clamp-2 min-h-[2lh] font-sans text-sm leading-snug font-semibold sm:text-[15px]">
          <NuxtLink :to="to" class="after:absolute after:inset-0 after:rounded-(--radius-card) focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-action focus-visible:after:ring-inset">{{ product.name }}</NuxtLink>
        </h3>
        <p v-if="tall" class="mt-1 hidden text-xs text-slate lg:line-clamp-2">{{ product.tagline }}</p>
        <p class="min-h-4 text-[11px] text-slate"><s v-if="compareAt"><span class="sr-only">Was</span>{{ formatCAD(compareAt) }}</s></p>
      </div>
      <button
        type="button"
        class="pill-price relative z-10 shrink-0 gap-1 self-start px-3 min-[400px]:self-auto sm:px-4"
        :aria-label="`Add ${product.name} to cart, ${product.sizes.length > 1 ? 'from ' : ''}${formatCAD(minPrice)}`"
        @click="addToCart({ product })"
      >
        <UIcon name="i-lucide-plus" class="size-3.5" aria-hidden="true" />{{ formatCAD(minPrice) }}
      </button>
    </div>
  </article>
</template>
