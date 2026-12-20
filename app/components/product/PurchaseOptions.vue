<script setup lang="ts">
import type { PurchaseType, SubscriptionFrequency } from '~/types'

defineProps<{ unitPrice: number }>()
const purchase = defineModel<PurchaseType>('purchase', { required: true })
const frequency = defineModel<SubscriptionFrequency>('frequency', { required: true })

const pct = PRICING.subscribeDiscount * 100
const frequencies = [
  { label: 'Every week', value: 1 },
  { label: 'Every 2 weeks', value: 2 },
  { label: 'Every 4 weeks', value: 4 },
]
</script>

<template>
  <fieldset class="space-y-3">
    <legend class="mb-2 text-sm font-semibold text-highlighted">How would you like it?</legend>

    <label
      class="flex cursor-pointer items-center gap-3 rounded-2xl border bg-white p-4 transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-action"
      :class="purchase === 'once' ? 'border-ink ring-1 ring-ink' : 'border-hairline'"
    >
      <input v-model="purchase" type="radio" name="purchase" value="once" class="size-4 accent-ink">
      <span class="flex-1 font-medium">One-time purchase</span>
      <span class="font-semibold">{{ formatCAD(unitPrice) }}</span>
    </label>

    <div
      class="rounded-2xl border bg-white p-4 transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-action"
      :class="purchase === 'subscribe' ? 'border-ink ring-1 ring-ink' : 'border-hairline'"
    >
      <label class="flex cursor-pointer items-center gap-3">
        <input v-model="purchase" type="radio" name="purchase" value="subscribe" class="size-4 accent-ink">
        <span class="flex-1">
          <span class="font-medium">Subscribe & save</span>
          <UBadge color="secondary" size="sm" class="ml-2 text-ink">-{{ pct }}%</UBadge>
          <span class="block text-sm text-muted">Skip, pause or cancel anytime (demo).</span>
        </span>
        <span class="text-right">
          <span class="block font-semibold">{{ formatCAD(Math.round(unitPrice * (1 - PRICING.subscribeDiscount))) }}</span>
          <s class="text-xs text-muted">{{ formatCAD(unitPrice) }}</s>
        </span>
      </label>
      <div v-if="purchase === 'subscribe'" class="mt-4 pl-7">
        <UFormField label="Deliver" name="frequency">
          <USelect v-model="frequency" :items="frequencies" class="w-full sm:w-56" />
        </UFormField>
      </div>
    </div>
  </fieldset>
</template>
