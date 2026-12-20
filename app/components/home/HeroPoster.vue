<template>
  <section class="mx-auto grid max-w-6xl items-center gap-6 px-(--spacing-gutter) pt-4 pb-10 md:grid-cols-2 lg:px-12 lg:pt-6 lg:pb-16" aria-labelledby="hero-title">
    <div class="relative order-2 md:order-1">
      <div class="relative mx-auto aspect-[4/5] w-full max-w-[300px] sm:max-w-[420px]">
        <div class="absolute inset-x-6 bottom-0 top-10 rounded-[36px] bg-pop" aria-hidden="true" />
        <NuxtImg
          fit="inside" src="/images/concept/classic.webp" alt="A bottle of ZoboTribe classic hibiscus zobo"
          format="webp" width="560" height="700" sizes="xs:300px sm:420px" loading="eager" fetchpriority="high"
          class="relative size-full -rotate-6 object-contain drop-shadow-[0_24px_30px_rgba(61,11,30,0.25)]"
        />
        <HomeRotatingBadge text="Brewed in Nisku · Alberta · " class="absolute top-0 right-0 rounded-full bg-action text-white sm:top-4 sm:-right-6" :size="96">
          <UIcon name="i-lucide-flower-2" class="size-7 text-pop" />
        </HomeRotatingBadge>
      </div>
    </div>

    <div class="order-1 md:order-2">
      <h1 id="hero-title" class="text-display-2xl">
        Pure
        <span class="relative mx-1 inline-block h-[0.78em] w-[1.4em] translate-y-[0.06em] overflow-hidden rounded-xl bg-action align-baseline sm:rounded-2xl" aria-hidden="true">
          <NuxtImg src="/images/concept/flatlay.webp" alt="" format="webp" width="240" height="160" fit="cover" class="size-full object-cover" />
        </span>
        <br>hibiscus. Bold<br>flavour.
      </h1>
      <p class="mt-4 max-w-sm text-slate sm:mt-5">Small-batch zobo, steeped slow with ginger and spice. Delivered chilled across Edmonton.</p>
      <div class="mt-6 flex flex-wrap gap-3">
        <NuxtLink to="/shop" class="pill-dark">Shop drinks <UIcon name="i-lucide-chevron-right" class="size-4" aria-hidden="true" /></NuxtLink>
        <NuxtLink to="/products/sample-classic-zobo" class="pill-outline">Subscribe & save {{ PRICING.subscribeDiscount * 100 }}%</NuxtLink>
      </div>
    </div>
  </section>
</template>
