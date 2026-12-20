<script setup lang="ts">
/** NO real reviews exist yet — these slots are clearly marked placeholders. */
const slots = [1, 2, 3]
</script>

<template>
  <section class="section" aria-labelledby="quotes-title">
    <div class="container-page">
      <UiSectionHeading eyebrow="From the tribe" title="What customers say" align="center">
        <div class="mt-4"><UiPlaceholderNote label="Placeholder — add real customer reviews (with permission)" /></div>
      </UiSectionHeading>
      <ul class="mt-12 grid gap-6 md:grid-cols-3">
        <li v-for="n in slots" :key="n">
          <figure class="h-full rounded-(--radius-card) border-2 border-dashed border-cream-300 bg-white/60 p-6">
            <UIcon name="i-lucide-quote" class="size-8 text-gold-400" aria-hidden="true" />
            <blockquote class="mt-4 text-lg italic text-muted">
              “Placeholder testimonial #{{ n }}. Replace with a genuine quote from a real customer.”
            </blockquote>
            <figcaption class="mt-6 text-sm font-semibold text-muted">— Customer name, neighbourhood</figcaption>
          </figure>
        </li>
      </ul>
    </div>
  </section>
</template>
