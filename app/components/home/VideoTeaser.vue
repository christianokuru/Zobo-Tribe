<template>
  <!-- TODO(client): swap the still for a short brand video (pouring / brewing) -->
  <section class="mx-auto max-w-5xl px-(--spacing-gutter) pb-14 lg:px-12 lg:pb-20" aria-label="Brand film">
    <div data-aos="zoom-in" class="relative h-64 overflow-hidden rounded-[28px] sm:h-80 lg:h-[420px]">
      <NuxtImg src="/images/concept/lifestyle.webp" alt="ZoboTribe bottles and iced zobo on a table" format="webp" width="1200" height="640" fit="cover" sizes="100vw lg:1000px" loading="lazy" class="size-full object-cover" />
      <div class="absolute inset-0 bg-wine/25" aria-hidden="true" />
      <HomeRotatingBadge text="Brand film coming soon · " class="absolute top-1/2 left-1/2 -translate-1/2 text-white" :size="120">
        <span class="grid size-12 place-items-center rounded-full bg-white/90 text-ink"><UIcon name="i-lucide-play" class="size-5" /></span>
      </HomeRotatingBadge>
      <UiPlaceholderNote class="absolute bottom-4 left-4" label="Video slot" />
    </div>
  </section>
</template>
