<script setup lang="ts">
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
      <dt>Mix & match discount ({{ PRICING.mixBundleDiscount * 100 }}%)</dt>
      <dd>−{{ formatCAD(t.bundleDiscount) }}</dd>
    </div>
    <div v-if="t.subscribeDiscount" class="flex justify-between text-success">
      <dt>Subscribe & save ({{ PRICING.subscribeDiscount * 100 }}%)</dt>
      <dd>−{{ formatCAD(t.subscribeDiscount) }}</dd>
    </div>
    <div class="flex justify-between">
      <dt class="text-muted">{{ cart.fulfilment === 'pickup' ? 'Pickup (Nisku)' : 'Delivery' }}</dt>
      <dd>{{ t.delivery ? formatCAD(t.delivery) : 'Free' }}</dd>
    </div>
    <p v-if="cart.fulfilment === 'delivery' && t.amountToFreeDelivery > 0" class="text-xs text-muted">
      Spend {{ formatCAD(t.amountToFreeDelivery) }} more for free delivery.
    </p>
    <div class="flex justify-between">
      <dt class="text-muted">GST (5%)</dt>
      <dd>{{ formatCAD(t.gst) }}</dd>
    </div>
    <div class="flex justify-between border-t border-default pt-3 text-base font-semibold text-highlighted">
      <dt>Total (CAD)</dt>
      <dd>{{ formatCAD(t.total) }}</dd>
    </div>
  </dl>
</template>
