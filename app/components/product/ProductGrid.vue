<script setup lang="ts">
import type { Product } from '~/types'

defineProps<{ products: Product[], priorityCount?: number }>()
</script>

<template>
  <ul class="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
    <li v-for="(p, i) in products" :key="p.id">
      <ProductCard :product="p" :priority="i < (priorityCount ?? 0)" />
    </li>
  </ul>
</template>
