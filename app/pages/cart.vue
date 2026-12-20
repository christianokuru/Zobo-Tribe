<script setup lang="ts">
usePageSeo({ title: 'Your cart', description: 'Review your ZoboTribe order, choose delivery or pickup and check your postal code.' })
useHead({ meta: [{ name: 'robots', content: 'noindex' }] })
const cart = useCartStore()
</script>

<template>
  <div class="container-page py-10 md:py-14">
    <h1 class="text-display-xl font-semibold text-highlighted">Your cart</h1>
    <ClientOnly>
      <div v-if="cart.lines.length" class="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div class="space-y-4">
          <CartBundleProgress />
          <ul class="divide-y divide-default rounded-(--radius-card) bg-white px-4 sm:px-6">
            <CartLineItem v-for="l in cart.lines" :key="l.key" :line="l" />
          </ul>
          <UButton to="/shop" color="neutral" variant="link" icon="i-lucide-arrow-left">Keep shopping</UButton>
        </div>
        <aside class="h-fit space-y-6 rounded-(--radius-card) bg-white p-6 lg:sticky lg:top-24" aria-label="Order summary">
          <CartFulfilmentPicker />
          <USeparator />
          <CartSummary />
          <UButton to="/checkout" block size="xl" trailing-icon="i-lucide-arrow-right">Go to checkout</UButton>
          <p class="text-center text-xs text-muted">Demo only — no payment will be taken.</p>
        </aside>
      </div>
      <div v-else class="mt-10 rounded-(--radius-card) bg-white p-10 text-center">
        <UIcon name="i-lucide-shopping-bag" class="size-12 text-hibiscus-300" aria-hidden="true" />
        <p class="mt-4 font-display text-2xl text-highlighted">Your cart is empty</p>
        <UButton to="/shop" class="mt-6">Browse the shop</UButton>
      </div>
      <template #fallback>
        <div class="mt-8 h-64 animate-pulse rounded-(--radius-card) bg-white" />
      </template>
    </ClientOnly>
  </div>
</template>
