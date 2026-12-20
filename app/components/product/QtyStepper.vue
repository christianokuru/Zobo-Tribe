<script setup lang="ts">
/** Compact −/+ stepper with 44px targets (fits the sticky mobile bar). */
const props = withDefaults(defineProps<{ min?: number, max?: number, label?: string }>(), { min: 1, max: 50, label: 'Quantity' })
const qty = defineModel<number>({ required: true })
const set = (n: number) => { qty.value = Math.min(props.max, Math.max(props.min, n)) }
</script>

<template>
  <div class="inline-flex h-12 shrink-0 items-center rounded-full ring-1 ring-ink/30" role="group" :aria-label="label">
    <button type="button" class="grid size-11 place-items-center rounded-full disabled:opacity-30" :disabled="qty <= min" aria-label="Decrease quantity" @click="set(qty - 1)">
      <UIcon name="i-lucide-minus" class="size-4" aria-hidden="true" />
    </button>
    <output class="w-6 text-center text-base font-semibold tabular-nums" aria-live="polite">{{ qty }}</output>
    <button type="button" class="grid size-11 place-items-center rounded-full disabled:opacity-30" :disabled="qty >= max" aria-label="Increase quantity" @click="set(qty + 1)">
      <UIcon name="i-lucide-plus" class="size-4" aria-hidden="true" />
    </button>
  </div>
</template>
