<script setup lang="ts">
const cart = useCartStore()
const route = useRoute()
watch(() => route.fullPath, () => { cart.drawerOpen = false })
</script>

<template>
  <USlideover
    v-model:open="cart.drawerOpen"
    side="right"
    :title="`Your cart (${cart.count})`"
    description="Review items before checkout"
    :ui="{ content: 'max-w-md', body: 'p-0 sm:p-0' }"
  >
    <template #body>
      <div v-if="cart.lines.length" class="space-y-4 p-4 sm:p-6">
        <CartBundleProgress />
        <ul class="divide-y divide-default">
          <CartLineItem v-for="l in cart.lines" :key="l.key" :line="l" compact />
        </ul>
      </div>
      <div v-else class="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
        <UIcon name="i-lucide-shopping-bag" class="size-12 text-steel" aria-hidden="true" />
        <p class="font-display text-base text-highlighted sm:text-xl">Your cart is empty</p>
        <UButton to="/shop">Browse the shop</UButton>
      </div>
    </template>
    <template v-if="cart.lines.length" #footer>
      <div class="w-full space-y-3">
        <div class="flex justify-between font-semibold text-highlighted">
          <span>Estimated total</span>
          <span>{{ formatCAD(cart.totals.total) }}</span>
        </div>
        <p v-if="cart.totals.bundleDiscount || cart.totals.subscribeDiscount" class="text-sm text-success">
          You’re saving {{ formatCAD(cart.totals.bundleDiscount + cart.totals.subscribeDiscount) }}
        </p>
        <div class="grid grid-cols-2 gap-2">
          <UButton to="/cart" color="neutral" variant="outline" block>View cart</UButton>
          <UButton to="/checkout" block trailing-icon="i-lucide-arrow-right">Checkout</UButton>
        </div>
      </div>
    </template>
  </USlideover>
</template>
