<script setup lang="ts">
const cart = useCartStore()
const t = computed(() => cart.totals)
const progress = computed(() => Math.min(100, (t.value.singleBottles / PRICING.mixBundleThreshold) * 100))
</script>

<template>
  <div class="rounded-2xl bg-tint-butter p-4 text-sm">
    <p v-if="t.bundleUnlocked" class="flex items-center gap-2 font-semibold text-ink">
      <UIcon name="i-lucide-party-popper" class="size-4" aria-hidden="true" />
      Mix & match unlocked: {{ pct(PRICING.mixBundleDiscount) }}% off single bottles!
    </p>
    <p v-else class="text-ink">
      Add <strong>{{ t.bottlesToBundle }} more bottle{{ t.bottlesToBundle === 1 ? '' : 's' }}</strong> to get
      {{ pct(PRICING.mixBundleDiscount) }}% off single bottles (mix any {{ PRICING.mixBundleThreshold }}).
    </p>
    <div class="mt-2 h-2 overflow-hidden rounded-full bg-control" role="progressbar" :aria-valuenow="t.singleBottles" aria-valuemin="0" :aria-valuemax="PRICING.mixBundleThreshold" aria-label="Bottles toward mix and match deal">
      <div class="h-full rounded-full bg-action transition-all" :style="{ width: `${progress}%` }" />
    </div>
  </div>
</template>
