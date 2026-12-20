<script setup lang="ts">
const gallery = [
  { src: '/images/concept/lifestyle.webp', alt: 'ZoboTribe bottles and iced zobo on a linen table', cover: true },
  { src: '/images/concept/party24.webp', alt: 'ZoboTribe 24-bottle case', cover: false },
  { src: '/images/concept/flatlay.webp', alt: 'Hibiscus, ginger, cloves, pineapple and mint beside a bottle', cover: true },
  { src: '/images/concept/sampler.webp', alt: 'ZoboTribe tasting sampler gift box', cover: false },
  { src: '/images/concept/mint.webp', alt: 'ZoboTribe Mint & Lime bottle', cover: false },
  { src: '/images/concept/dispenser.webp', alt: 'ZoboTribe event dispenser with iced zobo', cover: false },
]
</script>

<template>
  <section class="section" aria-labelledby="ig-title">
    <div class="container-page">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <UiSectionHeading eyebrow="Follow along" title="#ZoboTribe on Instagram" />
        <UiPlaceholderNote label="Placeholder — connect live Instagram feed" />
      </div>
      <!-- TODO(client): swap for real posts (Instagram Basic Display / Behold.so embed) -->
      <ul class="mt-10 grid grid-cols-3 gap-2 sm:gap-4 md:grid-cols-6">
        <li v-for="g in gallery" :key="g.src" class="group relative aspect-square overflow-hidden rounded-xl bg-cream-100">
          <NuxtImg format="webp" :fit="g.cover ? 'cover' : 'inside'" :src="g.src" :alt="g.alt" width="300" height="300" loading="lazy" class="size-full transition duration-500 group-hover:scale-105" :class="g.cover ? 'object-cover' : 'object-contain p-2'" />
          <span class="absolute inset-0 grid place-items-center bg-hibiscus-950/0 text-white opacity-0 transition group-hover:bg-hibiscus-950/40 group-hover:opacity-100" aria-hidden="true">
            <UIcon name="i-simple-icons-instagram" class="size-6" />
          </span>
        </li>
      </ul>
    </div>
  </section>
</template>
