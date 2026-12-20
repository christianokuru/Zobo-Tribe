<script setup lang="ts">
/** Visible marker for content the client must supply. */
withDefaults(defineProps<{ label?: string }>(), { label: 'Placeholder content' })
</script>

<template>
  <span class="inline-flex items-center gap-1.5 rounded-full border border-dashed border-launch/50 bg-white px-3 py-1 text-xs font-medium text-launch">
    <UIcon name="i-lucide-pencil-ruler" class="size-3.5" aria-hidden="true" />
    {{ label }}
  </span>
</template>
