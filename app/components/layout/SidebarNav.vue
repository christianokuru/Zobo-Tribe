<script setup lang="ts">
/** Sidebar contents — reused by the desktop sidebar and the mobile menu. */
const route = useRoute()
const cart = useCartStore()
const hydrated = useHydrated()
const preview = computed(() => (hydrated.value ? cart.lines.slice(0, 2) : []))
</script>

<template>
  <div class="flex h-full flex-col gap-5">
    <nav aria-label="Main">
      <ul class="space-y-1">
        <li v-for="item in mainNav" :key="item.to">
          <NuxtLink
            :to="item.to"
            class="flex items-center gap-3 rounded-full px-4 py-2.5 text-sm transition"
            :class="item.match(route) ? 'bg-action font-medium text-white' : 'text-ink hover:bg-mist'"
            :aria-current="item.match(route) ? 'page' : undefined"
          >
            <UIcon :name="item.icon" class="size-[18px]" aria-hidden="true" />
            {{ item.label }}
          </NuxtLink>
        </li>
      </ul>
    </nav>

    <div class="border-t border-control pt-5">
      <p class="px-4 text-xs text-slate">Quick actions</p>
      <ul class="mt-2 space-y-1 text-sm">
        <li>
          <NuxtLink to="/products/sample-classic-zobo" class="flex items-center gap-3 rounded-full px-4 py-2 hover:bg-mist">
            <span class="grid size-6 place-items-center rounded-full ring-1 ring-control"><UIcon name="i-lucide-plus" class="size-3.5" aria-hidden="true" /></span>
            Start a subscription
          </NuxtLink>
        </li>
        <li>
          <NuxtLink to="/wholesale" class="flex items-center gap-3 rounded-full px-4 py-2 hover:bg-mist">
            <span class="grid size-6 place-items-center rounded-full ring-1 ring-control"><UIcon name="i-lucide-plus" class="size-3.5" aria-hidden="true" /></span>
            Request an event quote
          </NuxtLink>
        </li>
      </ul>
    </div>

    <div class="border-t border-control pt-5">
      <p class="px-4 text-xs text-slate">In your cart <span class="font-semibold text-ink">{{ hydrated ? cart.count : 0 }}</span></p>
      <ul v-if="preview.length" class="mt-3 space-y-2 px-4 text-sm">
        <li v-for="l in preview" :key="l.key" class="flex items-center gap-2">
          <span class="grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-mist">
            <NuxtImg fit="inside" :src="l.image" alt="" width="160" height="200" format="webp" class="h-8 w-auto object-contain" />
          </span>
          <span class="min-w-0 flex-1 truncate">{{ l.name.replace('Sample ', '') }}</span>
          <button type="button" class="text-xs text-link hover:underline" @click="cart.drawerOpen = true">view</button>
        </li>
      </ul>
      <p v-else class="mt-2 px-4 text-sm text-slate">Nothing yet.</p>
      <NuxtLink to="/cart" class="inline-flex min-h-10 items-center px-4 text-xs text-slate hover:text-ink">See all</NuxtLink>
    </div>

    <div class="mt-auto rounded-2xl bg-mist p-4 text-xs text-slate [@media(max-height:860px)]:hidden">
      <p class="font-semibold text-ink">Delivering across Edmonton</p>
      <p class="mt-1">Free pickup in Nisku, AB. Demo store, no real orders.</p>
    </div>
  </div>
</template>
