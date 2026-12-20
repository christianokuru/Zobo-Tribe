<script setup lang="ts">
/**
 * Product "stage": flavour-tinted backdrop, big pack shot. Full-bleed on phones.
 * Overlay controls (back, favourite, share, badges) come in via the default slot.
 */
const props = defineProps<{ images: string[], alt: string, tint: string }>()
const active = ref(0)
watch(() => props.images, () => { active.value = 0 })
const stage = computed(() => ({ backgroundColor: `color-mix(in srgb, ${props.tint} 28%, #f9e6ea)` }))
</script>

<template>
  <div class="flex min-w-0 flex-col gap-3 md:flex-row-reverse md:items-start">
    <div class="relative -mx-(--spacing-gutter) h-[min(46svh,26rem)] min-w-0 flex-none md:flex-1 overflow-hidden md:mx-0 md:aspect-[4/5] md:h-auto md:rounded-(--radius-card)" :style="stage">
      <div class="absolute top-1/2 left-1/2 aspect-square h-[82%] max-h-[26rem] -translate-1/2 rounded-full bg-white/45" aria-hidden="true" />
      <NuxtImg
        :key="images[active]" fit="inside" format="webp" :src="images[active]"
        :alt="images.length > 1 ? `${alt}, image ${active + 1} of ${images.length}` : alt"
        width="900" height="1125" sizes="100vw md:50vw" loading="eager" fetchpriority="high"
        class="absolute inset-0 size-full object-contain px-6 pt-12 pb-6 drop-shadow-[0_24px_28px_rgba(61,11,30,0.22)] md:p-10"
      />
      <slot />
    </div>
    <div v-if="images.length > 1" role="group" aria-label="Product images" class="flex gap-3 md:flex-col">
      <button
        v-for="(img, i) in images" :key="img" type="button"
        class="aspect-[4/5] w-12 shrink-0 overflow-hidden rounded-xl border-2 bg-white transition md:w-20"
        :class="i === active ? 'border-ink' : 'border-transparent opacity-70 hover:opacity-100'"
        :aria-label="`Show image ${i + 1}`" :aria-pressed="i === active" @click="active = i"
      >
        <NuxtImg fit="inside" format="webp" :src="img" alt="" width="160" height="200" loading="lazy" class="size-full scale-125 object-contain" />
      </button>
    </div>
  </div>
</template>
