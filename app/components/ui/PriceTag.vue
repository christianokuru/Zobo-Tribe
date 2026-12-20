<script setup lang="ts">
withDefaults(defineProps<{ price: number, compareAt?: number, from?: boolean, size?: 'sm' | 'lg' }>(), { size: 'sm' })
</script>

<template>
  <p class="flex items-baseline gap-2">
    <span v-if="from" class="text-sm text-muted">From</span>
    <span class="font-semibold text-highlighted" :class="size === 'lg' ? 'text-2xl' : 'text-base'">{{ formatCAD(price) }}</span>
    <s v-if="compareAt && compareAt > price" class="text-sm text-muted">
      <span class="sr-only">Was</span>{{ formatCAD(compareAt) }}
    </s>
  </p>
</template>
