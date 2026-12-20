<script setup lang="ts">
// Phones: leave room for the fixed bottom bar (nav, or the product page's buy bar). None on checkout.
const route = useRoute()
const spaceForBar = computed(() => !route.path.startsWith('/checkout'))

const cols = [
  { title: 'Shop', links: mainNav.filter(i => i.to.startsWith('/shop')).map(i => ({ label: i.label, to: i.to })) },
  { title: 'ZoboTribe', links: [
    { label: 'Our story', to: '/about' },
    { label: 'Wholesale & events', to: '/wholesale' },
    { label: 'Help & FAQ', to: '/contact' },
  ] },
]
// TODO(client): real social profiles
const socials = ['Instagram', 'TikTok', 'Facebook', 'WhatsApp']
</script>

<template>
  <footer :class="spaceForBar ? 'pb-24 md:pb-0' : ''">
    <div class="mx-auto grid max-w-6xl gap-10 px-(--spacing-gutter) py-14 lg:grid-cols-[1fr_1px_1fr] lg:gap-12 lg:px-12 lg:py-16">
      <div class="grid grid-cols-2 gap-8 text-sm">
        <nav v-for="c in cols" :key="c.title" :aria-label="c.title">
          <h2 class="font-sans text-sm font-semibold normal-case">{{ c.title }}</h2>
          <ul class="mt-2">
            <li v-for="l in c.links" :key="l.to"><NuxtLink :to="l.to" class="inline-block py-1.5 text-slate hover:text-ink hover:underline">{{ l.label }}</NuxtLink></li>
          </ul>
        </nav>
        <div>
          <h2 class="font-sans text-sm font-semibold normal-case">Free delivery over</h2>
          <p class="mt-1 font-display text-3xl font-bold sm:text-4xl">{{ formatCAD(PRICING.freeDeliveryThreshold).replace('.00', '') }}</p>
        </div>
        <div>
          <h2 class="font-sans text-sm font-semibold normal-case">Pickup</h2>
          <address class="mt-2 text-slate not-italic">Nisku, Alberta<br>Address & hours TBC</address>
        </div>
      </div>
      <div class="hidden bg-hairline lg:block" aria-hidden="true" />
      <div>
        <p class="font-display text-[clamp(2.75rem,9vw,6.5rem)] leading-[0.9] font-bold tracking-[-0.04em] lowercase" aria-hidden="true">zobotribe<span class="align-super text-[0.3em] text-pop-strong">✦</span></p>
        <p class="mt-4 max-w-md font-display text-base leading-snug sm:mt-5 sm:text-xl font-semibold normal-case">Hibiscus drinks with African roots, steeped in Nisku and delivered chilled across Edmonton.</p>
      </div>
    </div>

    <ul class="mx-auto grid max-w-6xl grid-cols-2 px-(--spacing-gutter) md:grid-cols-4 lg:px-12" aria-label="Social (placeholder links)">
      <li v-for="(s, i) in socials" :key="s" class="ring-1 ring-ink/70" :class="[i === 0 && 'rounded-tl-2xl', i === 1 && 'max-md:rounded-tr-2xl', i === 3 && 'md:rounded-tr-2xl']">
        <a href="#" class="flex min-h-14 items-center justify-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase hover:bg-pop" @click.prevent>{{ s }} <UIcon name="i-lucide-arrow-up-right" class="size-4" aria-hidden="true" /></a>
      </li>
    </ul>
    <div class="bg-pop">
      <p class="mx-auto flex max-w-6xl flex-wrap justify-between gap-x-6 gap-y-1 px-(--spacing-gutter) py-3 text-xs lg:px-12">
        <span>© {{ new Date().getFullYear() }} ZoboTribe · Design mockup, demo only. No real orders or payments.</span>
        <span>Privacy · Refunds · Shipping · Terms (policies TBC)</span>
      </p>
    </div>
  </footer>
</template>
