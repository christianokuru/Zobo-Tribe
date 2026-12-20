<script setup lang="ts">
const steps = [
  { icon: 'i-lucide-flower-2', title: 'Steep', text: 'Dried hibiscus petals are slowly steeped to draw out that deep ruby colour.' },
  { icon: 'i-lucide-citrus', title: 'Infuse', text: 'Fresh ginger, fruit and spice are added in small batches for balance.' },
  { icon: 'i-lucide-snowflake', title: 'Chill & deliver', text: 'Bottled, chilled and brought to your door across the Edmonton area.' },
]
</script>

<template>
  <section class="section bg-white" aria-labelledby="how-title">
    <div class="container-page">
      <UiSectionHeading eyebrow="How it’s made" title="From petal to bottle" align="center">
        <div class="mt-4"><UiPlaceholderNote label="Placeholder process copy — confirm with owner" /></div>
      </UiSectionHeading>
      <ol class="mt-12 grid gap-6 md:grid-cols-3">
        <li v-for="(s, i) in steps" :key="s.title" class="relative rounded-(--radius-card) bg-cream-50 p-6 md:p-8">
          <span class="absolute top-6 right-6 font-display text-5xl font-semibold text-hibiscus-100" aria-hidden="true">0{{ i + 1 }}</span>
          <span class="grid size-12 place-items-center rounded-full bg-hibiscus-800 text-white">
            <UIcon :name="s.icon" class="size-6" aria-hidden="true" />
          </span>
          <h3 class="mt-5 text-display-md font-semibold text-highlighted">{{ s.title }}</h3>
          <p class="mt-2 text-muted">{{ s.text }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>
