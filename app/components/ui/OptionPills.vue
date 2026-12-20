<script setup lang="ts" generic="T extends { id: string, label: string }">
/** Accessible pill radio group (native radios → full keyboard support). */
defineProps<{ legend: string, name: string, options: T[] }>()
const model = defineModel<string>({ required: true })
</script>

<template>
  <fieldset>
    <legend class="mb-2 text-[13px] font-semibold sm:text-sm text-highlighted">{{ legend }}</legend>
    <div class="flex flex-wrap gap-2">
      <label
        v-for="o in options"
        :key="o.id"
        class="inline-flex min-h-10 cursor-pointer items-center gap-1 rounded-full border px-3.5 text-[13px] sm:min-h-11 sm:px-4 sm:text-sm font-medium transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-action"
        :class="model === o.id ? 'border-ink bg-ink text-white' : 'border-hairline bg-white text-default hover:border-steel'"
      >
        <input v-model="model" type="radio" :name="name" :value="o.id" class="sr-only">
        <slot :option="o">{{ o.label }}</slot>
      </label>
    </div>
  </fieldset>
</template>
