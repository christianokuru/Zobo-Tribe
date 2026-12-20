<script setup lang="ts">
import type { PurchaseType, SubscriptionFrequency } from '~/types'

const props = defineProps<{ unitPrice: number }>()
const purchase = defineModel<PurchaseType>('purchase', { required: true })
const frequency = defineModel<SubscriptionFrequency>('frequency', { required: true })

const off = pct(PRICING.subscribeDiscount)
const subPrice = computed(() => Math.round(props.unitPrice * (1 - PRICING.subscribeDiscount)))
const frequencies: { label: string, value: SubscriptionFrequency }[] = [
  { label: 'Weekly', value: 1 },
  { label: 'Every 2 wks', value: 2 },
  { label: 'Every 4 wks', value: 4 },
]
const card = (on: boolean) => on ? 'bg-white ring-2 ring-ink' : 'bg-white/50 ring-1 ring-hairline hover:ring-steel'
</script>

<template>
  <fieldset>
    <legend class="mb-2 text-[13px] font-semibold sm:text-sm">How would you like it?</legend>
    <!-- Two side-by-side cards: one thumb-tap, price comparison at a glance -->
    <div class="grid grid-cols-2 gap-2">
      <label class="relative flex cursor-pointer flex-col rounded-2xl p-3 sm:p-3.5 transition has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-action" :class="card(purchase === 'once')">
        <input v-model="purchase" type="radio" name="purchase" value="once" class="sr-only">
        <span class="text-[13px] font-medium sm:text-sm">One-time</span>
        <span class="mt-0.5 text-base font-semibold sm:text-lg">{{ formatCAD(unitPrice) }}</span>
        <span class="text-xs text-slate">Order whenever</span>
      </label>
      <label class="relative flex cursor-pointer flex-col rounded-2xl p-3 sm:p-3.5 transition has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-action" :class="card(purchase === 'subscribe')">
        <input v-model="purchase" type="radio" name="purchase" value="subscribe" class="sr-only">
        <span class="absolute -top-2.5 right-3 rounded-full bg-pop-strong px-2 py-0.5 text-[11px] font-semibold text-white">{{ off }}% off</span>
        <span class="text-[13px] font-medium sm:text-sm">Subscribe and save</span>
        <span class="mt-1 flex items-baseline gap-1.5"><span class="text-base font-semibold sm:text-lg">{{ formatCAD(subPrice) }}</span><s class="text-xs text-slate"><span class="sr-only">Was</span>{{ formatCAD(unitPrice) }}</s></span>
        <span class="text-xs text-slate">Skip or pause anytime</span>
      </label>
    </div>

    <div v-if="purchase === 'subscribe'" class="mt-3" role="radiogroup" aria-label="Delivery frequency">
      <div class="grid grid-cols-3 gap-2">
        <label
          v-for="f in frequencies" :key="f.value"
          class="flex min-h-10 cursor-pointer items-center justify-center rounded-full text-xs font-medium transition has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-action"
          :class="frequency === f.value ? 'bg-ink text-white' : 'bg-white/50 ring-1 ring-hairline'"
        >
          <input v-model="frequency" type="radio" name="frequency" :value="f.value" class="sr-only">{{ f.label }}
        </label>
      </div>
      <p class="mt-2 text-xs text-slate">Demo only: no payment is taken.</p>
    </div>
  </fieldset>
</template>
