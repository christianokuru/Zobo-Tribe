<script setup lang="ts">
const cart = useCartStore()
const hydrated = useHydrated()
const route = useRoute()
const hidden = computed(() => route.path.startsWith('/checkout') || route.path.startsWith('/products/'))
const items = [
  { label: 'Home', to: '/', icon: 'i-lucide-house', match: (p: string) => p === '/' },
  { label: 'Shop', to: '/shop', icon: 'i-lucide-zap', match: (p: string) => p.startsWith('/shop') },
  { label: 'Events', to: '/wholesale', icon: 'i-lucide-store', match: (p: string) => p.startsWith('/wholesale') },
  { label: 'Help', to: '/contact', icon: 'i-lucide-life-buoy', match: (p: string) => p.startsWith('/contact') },
]
const cartActive = computed(() => route.path.startsWith('/cart'))
// Which tab is current. If none is (e.g. /about), nothing is dimmed.
const current = computed(() => (cartActive.value ? 'cart' : items.find(i => i.match(route.path))?.to ?? null))
const tone = (key: string) => (current.value === null || current.value === key ? 'opacity-100' : 'opacity-40')
</script>

<template>
  <nav v-if="!hidden" aria-label="Quick links" class="pb-safe fixed inset-x-3 bottom-3 z-40 rounded-full bg-white/90 ring-1 ring-control backdrop-blur-xl md:hidden">
    <ul class="grid grid-cols-5">
      <li v-for="item in items" :key="item.to">
        <NuxtLink
          :to="item.to"
          class="flex flex-col items-center gap-0.5 py-2 text-[10px] text-ink"
          :class="[tone(item.to), current === item.to && 'font-semibold']"
          :aria-current="current === item.to ? 'page' : undefined"
        >
          <UIcon :name="item.icon" class="size-[18px]" aria-hidden="true" />{{ item.label }}
        </NuxtLink>
      </li>
      <li>
        <button
          type="button"
          class="flex w-full flex-col items-center gap-0.5 py-2 text-[10px] text-ink"
          :class="[tone('cart'), cartActive && 'font-semibold']"
          :aria-label="`Open cart, ${hydrated ? cart.count : 0} items`"
          @click="cart.drawerOpen = true"
        >
          <span class="relative size-[18px]">
            <UIcon name="i-lucide-shopping-bag" class="size-[18px]" aria-hidden="true" />
            <span v-if="hydrated && cart.count" class="absolute -top-2 -right-3 grid min-w-5 place-items-center rounded-full bg-pop-strong px-1 text-[10px] font-bold text-white" aria-hidden="true">{{ cart.count }}</span>
          </span>
          Cart
        </button>
      </li>
    </ul>
  </nav>
</template>
