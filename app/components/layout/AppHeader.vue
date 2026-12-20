<script setup lang="ts">

const cart = useCartStore()
const hydrated = useHydrated()
const menuOpen = ref(false)
const route = useRoute()
watch(() => route.fullPath, () => { menuOpen.value = false })
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-default bg-default/85 backdrop-blur-md">
    <div class="container-page flex h-(--ui-header-height) items-center justify-between gap-4">
      <div class="flex items-center gap-2">
        <UButton
          class="lg:hidden"
          icon="i-lucide-menu"
          color="neutral"
          variant="ghost"
          size="md"
          aria-label="Open menu"
          @click="menuOpen = true"
        />
        <UiBrandLogo />
      </div>

      <nav aria-label="Main" class="hidden lg:block">
        <ul class="flex items-center gap-1">
          <li v-for="item in mainNav" :key="item.to">
            <NuxtLink
              :to="item.to"
              class="rounded-full px-4 py-2 text-sm font-medium text-default transition hover:bg-hibiscus-50 hover:text-hibiscus-800"
              active-class="text-hibiscus-800"
            >
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <div class="flex items-center gap-2">
        <UButton to="/shop" class="hidden sm:inline-flex" size="md">Shop now</UButton>
        <UButton
          color="neutral"
          variant="ghost"
          size="md"
          icon="i-lucide-shopping-bag"
          :aria-label="`Open cart, ${hydrated ? cart.count : 0} items`"
          class="relative"
          @click="cart.drawerOpen = true"
        >
          <span
            v-if="hydrated && cart.count"
            class="absolute -top-0.5 -right-0.5 grid min-w-5 place-items-center rounded-full bg-gold-500 px-1 text-[11px] font-bold text-hibiscus-950"
            aria-hidden="true"
          >{{ cart.count }}</span>
        </UButton>
      </div>
    </div>

    <USlideover v-model:open="menuOpen" side="left" title="Menu" description="Site navigation">
      <template #body>
        <nav aria-label="Mobile">
          <ul class="space-y-1">
            <li v-for="item in [{ label: 'Home', to: '/' }, ...mainNav]" :key="item.to">
              <NuxtLink :to="item.to" class="block rounded-xl px-4 py-3 text-lg font-medium hover:bg-hibiscus-50">
                {{ item.label }}
              </NuxtLink>
            </li>
          </ul>
        </nav>
      </template>
      <template #footer>
        <UButton to="/shop" block>Shop now</UButton>
      </template>
    </USlideover>
  </header>
</template>
