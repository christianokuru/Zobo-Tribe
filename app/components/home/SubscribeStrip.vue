<template>
  <section class="bg-gold-100" aria-labelledby="sub-title">
    <div class="container-page flex flex-col items-start gap-5 py-10 md:flex-row md:items-center md:justify-between">
      <div class="flex items-start gap-4">
        <span class="grid size-12 shrink-0 place-items-center rounded-full bg-white text-hibiscus-800">
          <UIcon name="i-lucide-repeat" class="size-6" aria-hidden="true" />
        </span>
        <div>
          <h2 id="sub-title" class="text-display-md font-semibold text-hibiscus-950">Subscribe & save {{ PRICING.subscribeDiscount * 100 }}%</h2>
          <p class="text-gold-900">Fresh zobo every 1, 2 or 4 weeks. Skip, pause or cancel anytime.</p>
        </div>
      </div>
      <UButton to="/products/sample-classic-zobo" size="xl" trailing-icon="i-lucide-arrow-right">Start a subscription</UButton>
    </div>
  </section>
</template>
