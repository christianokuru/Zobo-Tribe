<script setup lang="ts">
const cart = useCartStore()
const hydrated = useHydrated()
const route = useRoute()
const hidden = computed(() => route.path.startsWith('/checkout') || route.path.startsWith('/products/'))
const items = [
  { label: 'Home', to: '/', icon: 'i-lucide-house' },
  { label: 'Shop', to: '/shop', icon: 'i-lucide-zap' },
  { label: 'Events', to: '/wholesale', icon: 'i-lucide-store' },
  { label: 'Help', to: '/contact', icon: 'i-lucide-life-buoy' },
]
</script>

<template>
  <nav v-if="!hidden" aria-label="Quick links" class="pb-safe fixed inset-x-3 bottom-3 z-40 rounded-full bg-white/90 ring-1 ring-control backdrop-blur-xl md:hidden">
    <ul class="grid grid-cols-5">
      <li v-for="item in items" :key="item.to">
        <NuxtLink :to="item.to" class="flex flex-col items-center gap-0.5 py-2.5 text-[10px] text-slate" exact-active-class="!text-action font-medium">
          <UIcon :name="item.icon" class="size-5" aria-hidden="true" />{{ item.label }}
        </NuxtLink>
      </li>
      <li>
        <button type="button" class="flex w-full flex-col items-center gap-0.5 py-2.5 text-[10px] text-slate" :aria-label="`Open cart, ${hydrated ? cart.count : 0} items`" @click="cart.drawerOpen = true">
          <span class="relative size-5">
            <UIcon name="i-lucide-shopping-bag" class="size-5" aria-hidden="true" />
            <span v-if="hydrated && cart.count" class="absolute -top-2 -right-3 grid min-w-5 place-items-center rounded-full bg-action px-1 text-[10px] font-bold text-white" aria-hidden="true">{{ cart.count }}</span>
          </span>
          Cart
        </button>
      </li>
    </ul>
  </nav>
</template>
