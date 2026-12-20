<script setup lang="ts">
defineProps<{ light?: boolean }>()
</script>

<template>
  <NuxtLink to="/" class="inline-flex items-center gap-2 rounded-full" aria-label="ZoboTribe home">
    <img src="/favicon.svg" alt="" width="32" height="32" class="size-8">
    <span class="font-display text-xl font-bold tracking-tight" :class="light ? 'text-white' : 'text-hibiscus-800'">
      Zobo<span :class="light ? 'text-gold-300' : 'text-gold-600'">Tribe</span>
    </span>
  </NuxtLink>
</template>
