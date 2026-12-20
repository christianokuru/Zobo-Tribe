<script setup lang="ts">
const cart = useCartStore()
const hydrated = useHydrated()
const route = useRoute()
const menuOpen = ref(false)
watch(() => route.fullPath, () => { menuOpen.value = false })

// Short pill nav (desktop). Full list lives in the mobile menu.
const pills = mainNav.filter(i => ['/shop', '/shop?category=bundle', '/wholesale', '/about'].includes(i.to))
const count = computed(() => (hydrated.value ? cart.count : 0))
</script>

<template>
  <header class="sticky top-0 z-40 bg-mist/90 backdrop-blur-xl lg:static lg:bg-transparent lg:backdrop-blur-none">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-(--spacing-gutter) lg:h-20 lg:px-12">
      <UiBrandLogo />

      <nav aria-label="Main" class="hidden lg:block">
        <ul class="flex gap-2">
          <li v-for="item in pills" :key="item.to">
            <NuxtLink
              :to="item.to"
              class="inline-flex min-h-9 items-center rounded-full px-4 text-[13px] ring-1 ring-ink transition hover:bg-pop"
              :class="item.match(route) ? 'bg-pop font-medium' : 'bg-white/40'"
              :aria-current="item.match(route) ? 'page' : undefined"
            >{{ item.label === 'Wholesale & events' ? 'Events' : item.label }}</NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="flex items-center gap-2">
        <NuxtLink to="/contact" class="hidden size-10 place-items-center rounded-full ring-1 ring-ink transition hover:bg-pop lg:grid" aria-label="Help and contact">
          <UIcon name="i-lucide-message-circle" class="size-[18px]" aria-hidden="true" />
        </NuxtLink>
        <button
          type="button"
          class="relative grid size-11 place-items-center rounded-full ring-1 ring-ink transition hover:bg-pop lg:size-10"
          :aria-label="`Open cart, ${count} items`"
          @click="cart.drawerOpen = true"
        >
          <UIcon name="i-lucide-shopping-bag" class="size-[18px]" aria-hidden="true" />
          <span v-if="count" class="absolute -top-1 -right-1 grid h-5 min-w-5 place-items-center rounded-full bg-pop-strong px-1 text-[10px] font-bold text-white" aria-hidden="true">{{ count }}</span>
        </button>
        <button
          type="button"
          class="grid size-11 place-items-center rounded-full bg-action text-white lg:hidden"
          aria-label="Open menu"
          @click="menuOpen = true"
        >
          <UIcon name="i-lucide-menu" class="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>

    <USlideover v-model:open="menuOpen" side="right" title="ZoboTribe" description="Site navigation">
      <template #body>
        <LayoutSidebarNav />
      </template>
    </USlideover>
  </header>
</template>
