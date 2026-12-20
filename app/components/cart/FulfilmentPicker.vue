<script setup lang="ts">
const cart = useCartStore()
const options = [
  { value: 'delivery', label: 'Local delivery', icon: 'i-lucide-truck', hint: `Free over ${formatCAD(PRICING.freeDeliveryThreshold)}` },
  { value: 'pickup', label: 'Pickup in Nisku', icon: 'i-lucide-store', hint: 'Free · ready next day' },
] as const
</script>

<template>
  <div class="space-y-4">
    <fieldset>
      <legend class="mb-2 text-sm font-semibold text-highlighted">Delivery or pickup?</legend>
      <div class="grid grid-cols-2 gap-2">
        <label
          v-for="o in options"
          :key="o.value"
          class="flex cursor-pointer flex-col gap-1 rounded-2xl border bg-white p-3 text-sm transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold-500"
          :class="cart.fulfilment === o.value ? 'border-hibiscus-800 ring-1 ring-hibiscus-800' : 'border-cream-300'"
        >
          <input v-model="cart.fulfilment" type="radio" name="fulfilment" :value="o.value" class="sr-only">
          <UIcon :name="o.icon" class="size-5 text-hibiscus-800" aria-hidden="true" />
          <span class="font-semibold">{{ o.label }}</span>
          <span class="text-xs text-muted">{{ o.hint }}</span>
        </label>
      </div>
    </fieldset>
    <CartPostalCodeCheck v-if="cart.fulfilment === 'delivery'" />
  </div>
</template>
