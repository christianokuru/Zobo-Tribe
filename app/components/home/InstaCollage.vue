<script setup lang="ts">
// Static gallery for now. TODO(client): live Instagram feed + handle (link the heading once real).
const tiles = [
  { src: '/images/concept/lifestyle.webp', alt: 'Iced zobo on a linen table', bg: 'bg-white', cover: true, cls: 'md:col-start-1 md:row-start-2 md:row-span-2 md:self-center md:aspect-[4/5]' },
  { src: '/images/concept/classic.webp', alt: 'Classic hibiscus zobo bottle', bg: 'bg-tint-rose', cover: false, cls: 'md:col-start-2 md:col-span-2 md:row-start-2 md:row-span-3' },
  { src: '/images/concept/mint.webp', alt: 'Mint and lime cooler bottle', bg: 'bg-tint-mint', cover: false, cls: 'max-md:col-span-2 max-md:row-span-2 md:col-start-4 md:col-span-3 md:row-start-1 md:row-span-3' },
  { src: '/images/concept/party24.webp', alt: 'Family 24-pack box', bg: 'bg-[#bfe1f6]', cover: false, cls: 'md:col-start-4 md:row-start-4 md:row-span-2' },
  { src: '/images/concept/pineapple.webp', alt: 'Pineapple zobo bottle', bg: 'bg-tint-butter', cover: false, cls: 'md:col-start-5 md:row-start-4 md:row-span-2' },
  { src: '/images/concept/flatlay.webp', alt: 'Hibiscus, ginger and spices flat lay', bg: 'bg-white', cover: true, cls: 'md:col-start-6 md:row-start-4 md:row-span-2' },
]
</script>

<template>
  <section class="mx-auto max-w-6xl px-(--spacing-gutter) py-14 lg:px-12 lg:py-20" aria-labelledby="ig-title">
    <div class="grid gap-3 md:grid-cols-6 md:grid-rows-[repeat(5,minmax(0,64px))] lg:grid-rows-[repeat(5,minmax(0,78px))]">
      <div data-aos="fade-up" class="md:col-span-3 md:col-start-1 md:row-start-1">
        <p class="eyebrow">Follow us on</p>
        <h2 id="ig-title" class="mt-2 flex items-center gap-2 text-xl normal-case sm:text-2xl"><UIcon name="i-simple-icons-instagram" class="size-6" aria-hidden="true" /> ZoboTribe</h2>
      </div>
      <ul class="col-span-full grid grid-flow-dense grid-cols-3 gap-3 md:contents" aria-label="Instagram posts">
        <li v-for="(t, i) in tiles" :key="t.src" data-aos="zoom-in" :data-aos-delay="(i % 6) * 50" class="overflow-hidden rounded-2xl ring-1 ring-ink/70 max-md:aspect-square" :class="[t.bg, t.cls]">
          <NuxtImg :src="t.src" :alt="t.alt" format="webp" width="420" height="420" :fit="t.cover ? 'cover' : 'inside'" sizes="33vw md:25vw" loading="lazy" class="size-full" :class="t.cover ? 'object-cover' : 'object-contain p-2'" />
        </li>
      </ul>
    </div>
  </section>
</template>
