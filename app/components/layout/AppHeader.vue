<script setup lang="ts">
const cart = useCartStore()
const hydrated = useHydrated()
const route = useRoute()
const menuOpen = ref(false)
watch(() => route.fullPath, () => { menuOpen.value = false })

const segment = computed(() => (route.path.startsWith('/wholesale') ? 'wholesale' : 'retail'))
const thumbs = computed(() => (hydrated.value ? cart.lines.slice(0, 3) : []))
const extra = computed(() => Math.max(0, (hydrated.value ? cart.lines.length : 0) - 3))
</script>

<template>
  <header class="sticky top-0 z-40 bg-mist/90 backdrop-blur-xl lg:bg-mist lg:py-4 lg:backdrop-blur-none">
    <div class="flex h-(--ui-header-height) items-center justify-between gap-3 px-(--spacing-gutter) lg:h-16 lg:rounded-(--radius-nav) lg:bg-white lg:px-5">
      <!-- mobile -->
      <div class="flex items-center gap-1 lg:hidden">
        <UButton icon="i-lucide-menu" color="neutral" variant="ghost" size="lg" class="-ml-2 size-11 justify-center focus-visible:ring-2 focus-visible:ring-action" aria-label="Open menu" @click="menuOpen = true" />
        <UiBrandLogo />
      </div>

      <!-- desktop: delivery promise -->
      <div class="hidden items-center gap-3 lg:flex">
        <span class="font-display text-[34px] leading-none font-semibold">$60</span>
        <span class="text-xs leading-tight text-slate">Free delivery<br>over this amount</span>
      </div>

      <!-- segmented control (like Dashboard | Website) -->
      <nav aria-label="Store type" class="hidden rounded-full bg-mist p-1 md:flex">
        <NuxtLink
          to="/"
          class="inline-flex min-h-10 items-center rounded-full px-5 text-sm transition"
          :class="segment === 'retail' ? 'bg-white font-medium text-ink ring-1 ring-control' : 'text-slate hover:text-ink'"
        >Retail</NuxtLink>
        <NuxtLink
          to="/wholesale"
          class="inline-flex min-h-10 items-center rounded-full px-5 text-sm transition"
          :class="segment === 'wholesale' ? 'bg-white font-medium text-ink ring-1 ring-control' : 'text-slate hover:text-ink'"
        >Wholesale & events</NuxtLink>
      </nav>

      <div class="flex items-center gap-3">
        <button
          type="button"
          class="flex min-h-11 items-center gap-2 rounded-full bg-white py-1.5 pr-1.5 pl-4 text-sm font-medium ring-1 ring-control transition hover:ring-steel lg:bg-mist lg:ring-0"
          :aria-label="`Open cart, ${hydrated ? cart.count : 0} items`"
          @click="cart.drawerOpen = true"
        >
          <UIcon name="i-lucide-shopping-bag" class="size-4" aria-hidden="true" />
          <span class="hidden sm:inline">Cart</span>
          <span v-if="thumbs.length" class="hidden -space-x-2 min-[400px]:flex" aria-hidden="true">
            <span v-for="l in thumbs" :key="l.key" class="grid size-7 place-items-center overflow-hidden rounded-full bg-white ring-2 ring-white">
              <NuxtImg fit="inside" :src="l.image" alt="" width="160" height="200" format="webp" class="h-7 w-auto object-contain" />
            </span>
          </span>
          <span
            class="grid h-7 min-w-7 place-items-center rounded-full px-1.5 text-xs font-semibold"
            :class="hydrated && cart.count ? 'bg-action text-white' : 'bg-control text-slate'"
            aria-hidden="true"
          >{{ extra ? `+${extra}` : (hydrated ? cart.count : 0) }}</span>
        </button>
      </div>
    </div>

    <USlideover v-model:open="menuOpen" side="left" title="ZoboTribe" description="Site navigation">
      <template #body>
        <LayoutSidebarNav />
      </template>
    </USlideover>
  </header>
</template>
