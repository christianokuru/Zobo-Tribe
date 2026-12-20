<script setup lang="ts">
usePageSeo({
  title: 'Real zobo, made in Alberta',
  description: 'Small-batch hibiscus (zobo) drinks from Nisku, AB. Local delivery across Edmonton, subscribe & save, bundles and party packs.',
})
const { bestSellers } = useProducts()
</script>

<template>
  <div>
    <HomeHeroSection />

    <section class="section" aria-labelledby="best-title">
      <div class="container-page">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <UiSectionHeading eyebrow="Best sellers" title="Tribe favourites" />
          <UButton to="/shop" color="neutral" variant="link" trailing-icon="i-lucide-arrow-right">Shop all</UButton>
        </div>
        <ProductGrid class="mt-10" :products="bestSellers" />
      </div>
    </section>

    <HomeSubscribeStrip />
    <HomeBundleOffer />
    <HomeHowItsMade />
    <HomeTestimonials />
    <HomeDeliveryArea />
    <HomeInstagramGallery />
  </div>
</template>
