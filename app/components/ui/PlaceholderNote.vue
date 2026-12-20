<script setup lang="ts">
/** Visible marker for content the client must supply. */
withDefaults(defineProps<{ label?: string }>(), { label: 'Placeholder content' })
</script>

<template>
  <span class="inline-flex items-center gap-1.5 rounded-full border border-dashed border-gold-500 bg-gold-50 px-3 py-1 text-xs font-medium text-gold-800">
    <UIcon name="i-lucide-pencil-ruler" class="size-3.5" aria-hidden="true" />
    {{ label }}
  </span>
</template>
