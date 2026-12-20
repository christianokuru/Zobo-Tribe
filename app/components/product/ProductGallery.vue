<script setup lang="ts">
const props = defineProps<{ images: string[], alt: string }>()
const active = ref(0)
watch(() => props.images, () => { active.value = 0 })
</script>

<template>
  <div class="flex min-w-0 flex-col gap-3 md:flex-row-reverse md:items-start">
    <div class="relative aspect-[4/5] w-full min-w-0 flex-1 overflow-hidden rounded-(--radius-card) bg-white max-md:max-h-[42svh]">
      <NuxtImg fit="inside"
        format="webp"
        :key="images[active]"
        :src="images[active]"
        :alt="`${alt} — image ${active + 1} of ${images.length}`"
        width="900"
        height="1125"
        sizes="100vw md:50vw"
        loading="eager"
        fetchpriority="high"
        class="size-full object-contain p-6"
      />
    </div>
    <div v-if="images.length > 1" role="group" aria-label="Product images" class="flex gap-3 md:flex-col">
      <button
        v-for="(img, i) in images"
        :key="img"
        type="button"
        class="aspect-[4/5] w-12 shrink-0 overflow-hidden rounded-xl border-2 bg-white transition md:w-20"
        :class="i === active ? 'border-ink' : 'border-transparent opacity-70 hover:opacity-100'"
        :aria-label="`Show image ${i + 1}`"
        :aria-pressed="i === active"
        @click="active = i"
      >
        <NuxtImg fit="inside" format="webp" :src="img" alt="" width="160" height="200" loading="lazy" class="size-full scale-125 object-contain" />
      </button>
    </div>
  </div>
</template>
