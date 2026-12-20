<script setup lang="ts">
usePageSeo({ title: 'Our story', description: 'The story behind ZoboTribe — hibiscus drinks with African roots, made in Nisku, Alberta.' })

const values = [
  { icon: 'i-lucide-flower-2', title: 'Rooted in tradition', text: 'Placeholder — how the recipe honours the zobo our families made.' },
  { icon: 'i-lucide-hand-heart', title: 'Small batch', text: 'Placeholder — why batches stay small and hands-on.' },
  { icon: 'i-lucide-map-pin', title: 'Proudly local', text: 'Placeholder — made in Nisku, for neighbours across the Edmonton area.' },
  { icon: 'i-lucide-users', title: 'Built for community', text: 'Placeholder — events, churches, weddings and the wider tribe.' },
]
</script>

<template>
  <div>
    <section class="container-page page-top grid items-center gap-10 md:grid-cols-2">
      <div>
        <UiSectionHeading as="h1" eyebrow="Our story" title="A taste of home, brewed in Alberta" />
        <div class="mt-4"><UiPlaceholderNote label="Placeholder — owner’s story to come" /></div>
        <div class="mt-6 space-y-4 text-lg text-muted">
          <p>This is where ZoboTribe’s founding story goes: who started it, where the recipe comes from, and why it matters to bring real zobo to Alberta.</p>
          <p>Use this space for a personal note from the founder, ideally with a photo. Customers buy from people — this section builds that trust.</p>
        </div>
      </div>
      <NuxtImg format="webp" src="/images/concept/lifestyle.webp" alt="ZoboTribe bottles and iced zobo on a linen table" width="700" height="500" sizes="100vw md:50vw" loading="lazy" class="aspect-[7/5] w-full rounded-(--radius-card) object-cover" />
    </section>

    <section class="container-page" aria-labelledby="sourcing-title">
      <div data-aos="fade-up" class="bento grid items-center gap-10 bg-white p-6 md:grid-cols-2 md:p-12">
        <NuxtImg format="webp" src="/images/concept/flatlay.webp" alt="Dried hibiscus, ginger, cloves, pineapple, mint and lime beside a ZoboTribe bottle" width="700" height="500" sizes="100vw md:50vw" loading="lazy" class="order-2 aspect-[7/5] w-full rounded-(--radius-card) object-cover md:order-1" />
        <div class="order-1 md:order-2">
          <UiSectionHeading id="sourcing-title" eyebrow="Sourcing" title="What goes in the bottle" />
          <div class="mt-4"><UiPlaceholderNote label="Placeholder — confirm sourcing details" /></div>
          <p class="mt-6 text-lg text-muted">
            Describe where the hibiscus petals, ginger and fruit come from, and anything special about the process. Only include claims the business can stand behind (e.g. certifications, suppliers).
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
