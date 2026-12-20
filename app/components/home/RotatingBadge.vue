<script setup lang="ts">
/** Circular text badge that slowly spins (static under reduced motion). Caller positions it (absolute/relative). */
const props = withDefaults(defineProps<{ text: string, size?: number }>(), { size: 112 })
const id = useId()
</script>

<template>
  <div class="grid place-items-center" :style="{ width: `${props.size}px`, height: `${props.size}px` }" aria-hidden="true">
    <svg viewBox="0 0 100 100" class="spin-slow absolute inset-0 size-full">
      <defs><path :id="id" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
      <text class="fill-current text-[9.5px] font-semibold tracking-[0.18em] uppercase"><textPath :href="`#${id}`">{{ text }}</textPath></text>
    </svg>
    <slot />
  </div>
</template>
