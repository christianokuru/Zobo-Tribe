<script setup lang="ts">
/** "Add $X for free delivery" — counts what's in the cart plus what's being added. AOV lever. */
const props = defineProps<{ adding: number }>()
const cart = useCartStore()
const hydrated = useHydrated()
const threshold = PRICING.freeDeliveryThreshold
const total = computed(() => (hydrated.value ? cart.totals.subtotal : 0) + props.adding)
const left = computed(() => Math.max(0, threshold - total.value))
const pct = computed(() => Math.min(100, Math.round((total.value / threshold) * 100)))
</script>

<template>
  <div class="rounded-2xl bg-white/50 p-3.5 ring-1 ring-hairline">
    <p class="flex items-center gap-2 text-sm">
      <UIcon :name="left ? 'i-lucide-truck' : 'i-lucide-party-popper'" class="size-4 shrink-0" aria-hidden="true" />
      <span v-if="left">Add <strong>{{ formatCAD(left) }}</strong> more for free local delivery</span>
      <span v-else><strong>Free local delivery</strong> unlocked with this order</span>
    </p>
    <div class="mt-2.5 h-1.5 overflow-hidden rounded-full bg-control" role="progressbar" :aria-valuenow="pct" aria-valuemin="0" aria-valuemax="100" aria-label="Progress to free delivery">
      <div class="h-full rounded-full bg-action transition-[width] duration-500" :style="{ width: `${pct}%` }" />
    </div>
  </div>
</template>
