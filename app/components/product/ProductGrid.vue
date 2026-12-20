<script setup lang="ts">
import type { Product } from '~/types'

defineProps<{ products: Product[], priorityCount?: number }>()
</script>

<template>
  <ul class="grid grid-cols-2 gap-3 md:grid-cols-3 lg:gap-4 xl:grid-cols-4">
    <li v-for="(p, i) in products" :key="p.id" data-aos="fade-up" :data-aos-delay="(i % 4) * 50">
      <ProductCard :product="p" :priority="i < (priorityCount ?? 0)" />
    </li>
  </ul>
</template>
