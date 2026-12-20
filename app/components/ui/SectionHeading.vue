<script setup lang="ts">
withDefaults(defineProps<{
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  as?: 'h1' | 'h2'
  id?: string
}>(), { align: 'left', as: 'h2' })
</script>

<template>
  <div :class="align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'">
    <p v-if="eyebrow" class="eyebrow mb-3">{{ eyebrow }}</p>
    <component :is="as" :id="id" class="text-ink" :class="as === 'h1' ? 'text-display-xl' : 'text-display-lg'">{{ title }}</component>
    <p v-if="subtitle" class="mt-3 text-body text-slate">{{ subtitle }}</p>
    <slot />
  </div>
</template>
