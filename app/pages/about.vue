<script setup lang="ts">
usePageSeo({ title: 'Our story', description: 'The story behind ZoboTribe — hibiscus drinks with African roots, made in Nisku, Alberta.' })

const values = [
  { icon: 'i-lucide-flower-2', title: 'Rooted in tradition', text: 'Zobo the way it’s served at West African tables: hibiscus, ginger and spice.' },
  { icon: 'i-lucide-hand-heart', title: 'Small batch', text: 'Brewed in small batches so every bottle tastes the way it should.' },
  { icon: 'i-lucide-map-pin', title: 'Proudly local', text: 'Made in Nisku, for neighbours across the Edmonton area.' },
  { icon: 'i-lucide-users', title: 'Built for community', text: 'For family dinners, parties, church events and weddings.' },
]
</script>

<template>
  <div>
    <section class="container-page page-top grid items-center gap-10 md:grid-cols-2">
      <div>
        <UiSectionHeading as="h1" eyebrow="Our story" title="A taste of home, brewed in Alberta" />
        <div class="mt-6 space-y-4 text-base text-muted sm:text-lg">
          <p>ZoboTribe is a small-batch zobo brand. We brew deep-red hibiscus with ginger and spice, bottle it fresh and keep it cold.</p>
          <p>It’s the drink of Nigerian parties, Sunday lunches and hot afternoons, made here in Alberta to share with everyone.</p>
        </div>
        <p class="mt-6 inline-flex items-center gap-2 rounded-full border border-dashed border-hairline px-3 py-1 text-xs text-slate"><UIcon name="i-lucide-pen-line" class="size-3.5" aria-hidden="true" />Your story here</p>
      </div>
      <NuxtImg format="webp" src="/images/concept/lifestyle.webp" alt="ZoboTribe bottles and iced zobo on a linen table" width="700" height="500" sizes="100vw md:50vw" loading="lazy" class="aspect-[7/5] w-full rounded-(--radius-card) object-cover" />
    </section>

    <section class="container-page" aria-labelledby="sourcing-title">
      <div data-aos="fade-up" class="bento grid items-center gap-10 bg-white p-6 md:grid-cols-2 md:p-12">
        <NuxtImg format="webp" src="/images/concept/flatlay.webp" alt="Dried hibiscus, ginger, cloves, pineapple, mint and lime beside a ZoboTribe bottle" width="700" height="500" sizes="100vw md:50vw" loading="lazy" class="order-2 aspect-[7/5] w-full rounded-(--radius-card) object-cover md:order-1" />
        <div class="order-1 md:order-2">
          <UiSectionHeading id="sourcing-title" eyebrow="Sourcing" title="What goes in the bottle" />
          <p class="mt-6 text-base text-muted sm:text-lg">
            Dried hibiscus petals, fresh ginger and whole spices, with fruit and herbs for each flavour. Steeped slowly, lightly sweetened and chilled before it reaches you.
          </p>
        </div>
      </div>
    </section>

    <section class="container-page section" aria-labelledby="values-title">
      <UiSectionHeading id="values-title" data-aos="fade-up" eyebrow="Values" title="What the tribe stands for" align="center" />
      <ul class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="(v, i) in values" :key="v.title" data-aos="fade-up" :data-aos-delay="(i % 4) * 50" class="rounded-(--radius-card) bg-white p-6">
          <UIcon :name="v.icon" class="size-8 text-ink" aria-hidden="true" />
          <h3 class="mt-4 text-base font-semibold text-highlighted sm:text-xl">{{ v.title }}</h3>
          <p class="mt-2 text-sm text-muted">{{ v.text }}</p>
        </li>
      </ul>
      <div class="mt-12 text-center">
        <UButton to="/shop" size="xl" trailing-icon="i-lucide-arrow-right">Taste it yourself</UButton>
      </div>
    </section>
  </div>
</template>
