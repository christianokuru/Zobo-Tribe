<script setup lang="ts">
/** Bento box. Flat tones only (DESIGN.md: no gradients, no shadows). */
type Tone = 'white' | 'mist' | 'rose' | 'butter' | 'mint' | 'ink'
const props = withDefaults(defineProps<{ tone?: Tone, to?: string, label?: string }>(), { tone: 'white' })
const tones: Record<Tone, string> = {
  white: 'bg-white',
  mist: 'bg-mist',
  rose: 'bg-tint-rose',
  butter: 'bg-tint-butter',
  mint: 'bg-tint-mint',
  ink: 'bg-ink text-white',
}
const cls = computed(() => tones[props.tone])
</script>

<template>
  <div class="bento group" :class="cls">
    <slot />
    <NuxtLink
      v-if="to"
      :to="to"
      class="absolute top-4 right-4 z-10 grid size-11 place-items-center sm:size-10 rounded-full bg-white text-ink ring-1 ring-control transition group-hover:rotate-45"
      :aria-label="label ?? 'Open'"
    >
      <UIcon name="i-lucide-arrow-up-right" class="size-4" aria-hidden="true" />
    </NuxtLink>
  </div>
</template>
