<script setup lang="ts">
usePageSeo({ title: 'Order placed (demo)', description: 'Demo order confirmation.' })
useHead({ meta: [{ name: 'robots', content: 'noindex' }] })
const orders = useOrderStore()
const { formatSlot } = useDeliverySlots()
</script>

<template>
  <div class="container-page section">
    <ClientOnly>
      <div class="mx-auto max-w-xl rounded-[2rem] bg-white p-8 text-center shadow-(--shadow-soft) md:p-12">
        <span class="mx-auto grid size-16 place-items-center rounded-full bg-hibiscus-50 text-hibiscus-800">
          <UIcon name="i-lucide-party-popper" class="size-8" aria-hidden="true" />
        </span>
        <template v-if="orders.lastOrder">
          <h1 class="mt-6 text-display-lg font-semibold text-highlighted">Thank you, {{ orders.lastOrder.name }}!</h1>
          <p class="mt-3 text-muted">Your demo order <strong class="text-highlighted">{{ orders.lastOrder.number }}</strong> has been “placed”.</p>
          <dl class="mt-8 space-y-3 rounded-2xl bg-cream-50 p-5 text-left text-sm">
            <div class="flex justify-between gap-4"><dt class="text-muted">Items</dt><dd>{{ orders.lastOrder.itemCount }}</dd></div>
            <div class="flex justify-between gap-4"><dt class="text-muted">{{ orders.lastOrder.fulfilment === 'delivery' ? 'Delivery' : 'Pickup' }}</dt><dd class="text-right">{{ orders.lastOrder.slot ? formatSlot(orders.lastOrder.slot) : '—' }}</dd></div>
            <div class="flex justify-between gap-4"><dt class="text-muted">Confirmation to</dt><dd>{{ orders.lastOrder.email }}</dd></div>
            <div class="flex justify-between gap-4 border-t border-default pt-3 font-semibold"><dt>Total (CAD)</dt><dd>{{ formatCAD(orders.lastOrder.total) }}</dd></div>
          </dl>
        </template>
        <template v-else>
          <h1 class="mt-6 text-display-lg font-semibold text-highlighted">No recent order</h1>
          <p class="mt-3 text-muted">Place a demo order to see this page in action.</p>
        </template>
        <UAlert class="mt-6 text-left" color="warning" variant="subtle" icon="i-lucide-info" title="Demo only, no payment taken" description="No email is sent and no order is created." />
        <UButton to="/shop" class="mt-8">Continue shopping</UButton>
      </div>
    </ClientOnly>
  </div>
</template>
