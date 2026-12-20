<script setup lang="ts">
const cart = useCartStore()
const hydrated = useHydrated()
const route = useRoute()
const hidden = computed(() => route.path.startsWith('/checkout'))

const items = [
  { label: 'Home', to: '/', icon: 'i-lucide-house' },
  { label: 'Shop', to: '/shop', icon: 'i-lucide-store' },
  { label: 'Events', to: '/wholesale', icon: 'i-lucide-party-popper' },
  { label: 'Help', to: '/contact', icon: 'i-lucide-message-circle' },
]
</script>

<template>
  <nav
    v-if="!hidden"
    aria-label="Quick links"
    class="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-default bg-white/95 backdrop-blur md:hidden"
  >
    <ul class="grid grid-cols-5">
      <li v-for="item in items" :key="item.to">
        <NuxtLink
          :to="item.to"
          class="flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-medium text-muted"
          exact-active-class="!text-hibiscus-800"
        >
          <UIcon :name="item.icon" class="size-5" aria-hidden="true" />
          {{ item.label }}
        </NuxtLink>
      </li>
      <li>
        <button
          type="button"
          class="relative flex w-full flex-col items-center gap-0.5 py-2.5 text-[11px] font-semibold text-hibiscus-800"
          :aria-label="`Open cart, ${hydrated ? cart.count : 0} items`"
          @click="cart.drawerOpen = true"
        >
          <span class="relative">
            <UIcon name="i-lucide-shopping-bag" class="size-5" aria-hidden="true" />
            <span
              v-if="hydrated && cart.count"
              class="absolute -top-2 -right-3 grid min-w-5 place-items-center rounded-full bg-hibiscus-800 px-1 text-[10px] font-bold text-white"
              aria-hidden="true"
            >{{ cart.count }}</span>
          </span>
          Cart
        </button>
      </li>
    </ul>
  </nav>
</template>
