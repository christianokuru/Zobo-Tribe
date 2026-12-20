<script setup lang="ts">
const cart = useCartStore()
const t = computed(() => cart.totals)
const pct = computed(() => Math.min(100, (t.value.singleBottles / PRICING.mixBundleThreshold) * 100))
</script>

<template>
  <div class="rounded-2xl bg-gold-50 p-4 text-sm">
    <p v-if="t.bundleUnlocked" class="flex items-center gap-2 font-semibold text-gold-800">
      <UIcon name="i-lucide-party-popper" class="size-4" aria-hidden="true" />
      Mix & match unlocked: {{ PRICING.mixBundleDiscount * 100 }}% off single bottles!
    </p>
    <p v-else class="text-gold-900">
      Add <strong>{{ t.bottlesToBundle }} more bottle{{ t.bottlesToBundle === 1 ? '' : 's' }}</strong> to get
      {{ PRICING.mixBundleDiscount * 100 }}% off (mix any {{ PRICING.mixBundleThreshold }}).
    </p>
    <div class="mt-2 h-2 overflow-hidden rounded-full bg-gold-100" role="progressbar" :aria-valuenow="t.singleBottles" aria-valuemin="0" :aria-valuemax="PRICING.mixBundleThreshold" aria-label="Bottles toward mix and match deal">
      <div class="h-full rounded-full bg-gold-500 transition-all" :style="{ width: `${pct}%` }" />
    </div>
  </div>
</template>
