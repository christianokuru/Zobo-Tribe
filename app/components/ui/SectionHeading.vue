<script setup lang="ts">
withDefaults(defineProps<{
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  as?: 'h1' | 'h2'
}>(), { align: 'left', as: 'h2' })
</script>

<template>
  <div :class="align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'">
    <p v-if="eyebrow" class="eyebrow mb-3">{{ eyebrow }}</p>
    <component :is="as" class="text-display-lg font-semibold text-highlighted">{{ title }}</component>
    <p v-if="subtitle" class="mt-4 text-lg text-muted">{{ subtitle }}</p>
    <slot />
  </div>
</template>
