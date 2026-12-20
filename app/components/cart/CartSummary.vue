<script setup lang="ts">
/** One summary everywhere (drawer, cart, checkout): all figures come from the cart store's computeTotals. */
withDefaults(defineProps<{ pendingLabel?: string }>(), { pendingLabel: 'Calculated at checkout' })
const cart = useCartStore()
const t = computed(() => cart.totals)
</script>

<template>
  <dl class="space-y-2 text-sm">
    <div class="flex justify-between">
      <dt class="text-muted">Subtotal</dt>
      <dd>{{ formatCAD(t.subtotal) }}</dd>
    </div>
    <div v-if="t.bundleDiscount" class="flex justify-between text-success">
      <dt>Mix any {{ PRICING.mixBundleThreshold }} singles ({{ pct(PRICING.mixBundleDiscount) }}% off)</dt>
      <dd>−{{ formatCAD(t.bundleDiscount) }}</dd>
    </div>
    <div v-if="t.subscribeDiscount" class="flex justify-between text-success">
      <dt>Subscribe and save ({{ pct(PRICING.subscribeDiscount) }}%)</dt>
      <dd>−{{ formatCAD(t.subscribeDiscount) }}</dd>
    </div>
    <div class="flex justify-between">
      <dt class="text-muted">{{ cart.fulfilment === 'pickup' ? 'Pickup (Nisku)' : 'Delivery' }}</dt>
      <dd :class="t.deliveryPending && 'text-muted'">{{ t.deliveryPending ? pendingLabel : t.delivery ? formatCAD(t.delivery) : 'Free' }}</dd>
    </div>
    <p v-if="cart.fulfilment === 'delivery' && t.amountToFreeDelivery > 0" class="text-xs text-muted">
      Spend {{ formatCAD(t.amountToFreeDelivery) }} more for free delivery.
    </p>
    <div class="flex justify-between">
      <dt class="text-muted">GST ({{ pct(PRICING.gstRate) }}%)</dt>
      <dd>{{ formatCAD(t.gst) }}</dd>
    </div>
    <div class="flex justify-between border-t border-default pt-3 text-base font-semibold text-highlighted">
      <dt>{{ t.deliveryPending ? 'Total before delivery' : 'Total (CAD)' }}</dt>
      <dd>{{ formatCAD(t.total) }}</dd>
    </div>
  </dl>
</template>
