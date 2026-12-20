<template>
  <section class="relative overflow-hidden">
    <div class="pattern-adire absolute inset-0 opacity-60" aria-hidden="true" />
    <div class="container-page relative grid items-center gap-8 py-10 md:grid-cols-2 md:py-20">
      <div class="order-2 md:order-1">
        <p class="eyebrow mb-4">Hibiscus · Ginger · Made in Nisku, AB</p>
        <h1 class="text-display-2xl font-semibold text-hibiscus-950">
          Real zobo,<br><em class="font-medium text-hibiscus-800">made in Alberta.</em>
        </h1>
        <p class="mt-6 max-w-md text-lg text-muted">
          The deep-red hibiscus drink you grew up with — brewed in small batches and delivered chilled across the Edmonton area.
        </p>
        <div class="mt-8 flex flex-wrap gap-3">
          <UButton to="/shop" size="xl" trailing-icon="i-lucide-arrow-right">Shop now</UButton>
          <UButton to="/wholesale" size="xl" color="neutral" variant="outline">Order for an event</UButton>
        </div>
        <ul class="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          <li class="flex items-center gap-2"><UIcon name="i-lucide-truck" class="size-4 text-hibiscus-700" aria-hidden="true" /> Local delivery</li>
          <li class="flex items-center gap-2"><UIcon name="i-lucide-repeat" class="size-4 text-hibiscus-700" aria-hidden="true" /> Subscribe & save {{ PRICING.subscribeDiscount * 100 }}%</li>
          <li class="flex items-center gap-2"><UIcon name="i-lucide-store" class="size-4 text-hibiscus-700" aria-hidden="true" /> Pickup in Nisku</li>
        </ul>
      </div>
      <div class="order-1 md:order-2">
        <!-- TODO(client): hero lifestyle photo -->
        <NuxtImg
        format="webp"
          src="/images/site/hero.jpg"
          alt="Three bottles of ZoboTribe hibiscus drink surrounded by hibiscus flowers (placeholder illustration)"
          width="700"
          height="700"
          sizes="100vw md:50vw"
          loading="eager"
          fetchpriority="high"
          preload
          class="aspect-[4/3] w-full rounded-[2rem] md:aspect-square object-cover shadow-(--shadow-lift)"
        />
      </div>
    </div>
  </section>
</template>
