<template>
  <section class="section bg-hibiscus-50" aria-labelledby="area-title">
    <div class="container-page grid items-center gap-10 md:grid-cols-2">
      <div>
        <UiSectionHeading eyebrow="Delivery area" title="Chilled zobo, brought to your door" subtitle="We currently deliver around Edmonton and nearby communities, with free pickup in Nisku." />
        <ul class="mt-6 flex flex-wrap gap-2">
          <li v-for="a in DELIVERY_AREAS" :key="a" class="rounded-full bg-white px-3 py-1.5 text-sm font-medium text-hibiscus-800 shadow-(--shadow-soft)">{{ a }}</li>
        </ul>
        <p class="mt-4 text-xs text-muted">Demo delivery zones — final areas, days and fees to be confirmed by ZoboTribe.</p>
      </div>
      <div class="rounded-(--radius-card) bg-white p-6 shadow-(--shadow-soft) md:p-8">
        <CartPostalCodeCheck />
      </div>
    </div>
  </section>
</template>
