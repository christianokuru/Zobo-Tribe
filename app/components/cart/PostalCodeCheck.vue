<script setup lang="ts">
import type { ZoneResult } from '~/composables/useDeliveryZones'

const cart = useCartStore()
// Start empty so SSR and first client render match; restore the saved code after mount (UI-10).
const input = ref('')
const result = ref<ZoneResult | null>(null)
onMounted(() => {
  if (!cart.postalCode) return
  input.value = cart.postalCode
  result.value = checkPostalCode(cart.postalCode)
})
const id = useId()

function check() {
  input.value = normalizePostal(input.value)
  result.value = checkPostalCode(input.value)
  if (result.value.status !== 'invalid') cart.postalCode = input.value
}
</script>

<template>
  <form class="space-y-2" @submit.prevent="check">
    <label :for="id" class="text-sm font-medium text-highlighted">Check delivery to your postal code</label>
    <div class="flex gap-2">
      <UInput
        :id="id"
        v-model="input"
        placeholder="e.g. T9E 0A1"
        autocomplete="postal-code"
        maxlength="7"
        class="flex-1"
        :aria-describedby="`${id}-result`"
        @blur="input = normalizePostal(input)"
      />
      <UButton type="submit" color="neutral" variant="outline">Check</UButton>
    </div>
    <p :id="`${id}-result`" aria-live="polite" class="text-sm">
      <span v-if="result?.status === 'in-zone'" class="flex items-center gap-1.5 text-success">
        <UIcon name="i-lucide-circle-check" class="size-4" aria-hidden="true" /> Great — we deliver to {{ result.area }}.
      </span>
      <span v-else-if="result?.status === 'out-of-zone'" class="flex items-center gap-1.5 text-warning">
        <UIcon name="i-lucide-map-pin-off" class="size-4" aria-hidden="true" /> Outside our delivery area for now. Choose pickup in Nisku.
      </span>
      <span v-else-if="result?.status === 'invalid'" class="text-error">Enter a valid Canadian postal code (A1A 1A1).</span>
      <span v-else class="text-xs text-muted">We deliver to Edmonton (T5/T6), Nisku & Leduc (T9E), Beaumont, Sherwood Park, St. Albert, Spruce Grove, Fort Sask.</span>
    </p>
  </form>
</template>
