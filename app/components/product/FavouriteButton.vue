<script setup lang="ts">
const props = defineProps<{ productId: string, name: string }>()
const favs = useFavouritesStore()
const hydrated = useHydrated()
const on = computed(() => hydrated.value && favs.has(props.productId))
</script>

<template>
  <button
    type="button"
    class="grid size-11 shrink-0 place-items-center sm:size-10 rounded-full ring-1 transition"
    :class="on ? 'bg-tint-rose ring-brand' : 'bg-white ring-control hover:ring-steel'"
    :aria-label="on ? `Remove ${name} from favourites` : `Save ${name} to favourites`"
    :aria-pressed="on"
    @click.stop.prevent="favs.toggle(productId)"
  >
    <UIcon name="i-lucide-heart" class="size-4" :class="on ? 'text-brand' : 'text-ink'" aria-hidden="true" />
  </button>
</template>
