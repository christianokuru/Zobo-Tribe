<script setup lang="ts">
import type { CartLine } from '~/types'

const props = defineProps<{ line: CartLine, compact?: boolean }>()
const cart = useCartStore()
const qty = computed({
  get: () => props.line.qty,
  set: v => cart.setQty(props.line.key, Number(v) || 0),
})
const total = computed(() => lineTotal(props.line))
</script>

<template>
  <li class="flex gap-3 py-4">
    <NuxtLink :to="`/products/${line.slug}`" class="shrink-0 overflow-hidden rounded-xl bg-mist" :class="compact ? 'w-16' : 'w-16 min-[380px]:w-20 sm:w-24'">
      <NuxtImg fit="inside" format="webp" :src="line.image" :alt="line.name" width="160" height="200" loading="lazy" class="aspect-[4/5] size-full object-contain" />
    </NuxtLink>
    <div class="flex min-w-0 flex-1 flex-col">
      <div class="flex justify-between gap-2">
        <NuxtLink :to="`/products/${line.slug}`" class="font-semibold leading-snug text-highlighted hover:underline">{{ line.name }}</NuxtLink>
        <p class="shrink-0 font-semibold">{{ formatCAD(total) }}</p>
      </div>
      <p class="text-sm text-muted">{{ line.sizeLabel }} · {{ line.flavourLabel }}</p>
      <p v-if="line.purchase === 'subscribe'" class="mt-1 inline-flex items-center gap-1 text-xs font-medium text-ink">
        <UIcon name="i-lucide-repeat" class="size-3.5" aria-hidden="true" /> Every {{ line.frequency }} week{{ line.frequency === 1 ? '' : 's' }} · {{ PRICING.subscribeDiscount * 100 }}% off
      </p>
      <div class="mt-auto flex items-center justify-between gap-2 pt-2">
        <UInputNumber v-model="qty" :min="0" :max="50" class="w-32" :ui="{ base: 'text-base', increment: 'min-w-10 justify-center', decrement: 'min-w-10 justify-center' }" :aria-label="`Quantity of ${line.name}`" />
        <UButton color="neutral" variant="ghost" square icon="i-lucide-trash-2" class="size-10 justify-center" :aria-label="`Remove ${line.name}`" @click="cart.remove(line.key)" />
      </div>
    </div>
  </li>
</template>
