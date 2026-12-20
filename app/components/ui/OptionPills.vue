<script setup lang="ts" generic="T extends { id: string, label: string }">
/** Accessible pill radio group (native radios → full keyboard support). */
defineProps<{ legend: string, name: string, options: T[] }>()
const model = defineModel<string>({ required: true })
</script>

<template>
  <fieldset>
    <legend class="mb-2 text-sm font-semibold text-highlighted">{{ legend }}</legend>
    <div class="flex flex-wrap gap-2">
      <label
        v-for="o in options"
        :key="o.id"
        class="cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-gold-500"
        :class="model === o.id ? 'border-hibiscus-800 bg-hibiscus-800 text-white' : 'border-cream-300 bg-white text-default hover:border-hibiscus-400'"
      >
        <input v-model="model" type="radio" :name="name" :value="o.id" class="sr-only">
        <slot :option="o">{{ o.label }}</slot>
      </label>
    </div>
  </fieldset>
</template>
