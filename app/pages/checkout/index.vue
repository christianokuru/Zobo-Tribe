<script setup lang="ts">
import type { DeliverySlot } from '~/types'

usePageSeo({ title: 'Checkout', description: 'Demo checkout — no payment is taken.' })
useHead({ meta: [{ name: 'robots', content: 'noindex' }] })

const cart = useCartStore()
const orders = useOrderStore()
const { dates, windowsFor, isOpenDate, now } = useDeliverySlots()

const form = reactive({
  name: '',
  email: '',
  phone: '',
  address: '',
  unit: '',
  city: 'Edmonton',
  postal: cart.postalCode,
  notes: '',
  date: '',
  window: '',
  marketing: false,
})
const errors = ref<Record<string, string>>({})
const submitted = ref(false)
const placing = ref(false)

const zone = computed(() => checkPostalCode(form.postal))
const windows = computed(() => windowsFor(cart.fulfilment, form.date || undefined))
// Changing method or date can make the chosen window unavailable.
watch([() => cart.fulfilment, () => form.date], () => {
  if (!windows.value.some(w => w.label === form.window && !w.disabled)) form.window = ''
})
watch(() => form.postal, (v) => { if (checkPostalCode(v).status !== 'invalid') cart.postalCode = normalizePostal(v) })

function validate() {
  const e: Record<string, string> = {}
  if (form.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email.'
  if (form.phone.replace(/\D/g, '').length < 10) e.phone = 'Enter a 10-digit phone number.'
  if (cart.fulfilment === 'delivery') {
    if (form.address.trim().length < 5) e.address = 'Enter your street address.'
    if (zone.value.status === 'invalid') e.postal = 'Enter a valid postal code.'
    else if (zone.value.status === 'out-of-zone') e.postal = 'Outside our delivery area — choose pickup instead.'
  }
  now.value = new Date() // re-check against the clock at submit time
  if (!form.date || !form.window) e.slot = 'Choose a date and time window.'
  else if (!isOpenDate(form.date) || windows.value.find(w => w.label === form.window)?.disabled) e.slot = 'That slot is no longer available. Please pick another.'
  errors.value = e
  return Object.keys(e).length === 0
}

// Once the user has tried to submit, re-validate live so fixed fields clear their errors.
watch([form, () => cart.fulfilment], () => { if (submitted.value) validate() }, { deep: true })

async function placeOrder() {
  submitted.value = true
  if (!validate()) {
    nextTick(() => document.querySelector<HTMLElement>('[aria-invalid="true"], [data-error]')?.focus())
    return
  }
  placing.value = true
  await new Promise(r => setTimeout(r, 900)) // simulate network
  const slot: DeliverySlot = { date: form.date, window: form.window }
  orders.set({
    number: `ZT-DEMO-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
    placedAt: new Date().toISOString(),
    email: form.email,
    name: form.name.split(' ')[0] ?? form.name,
    fulfilment: cart.fulfilment,
    slot,
    total: cart.totals.total,
    itemCount: cart.count,
  })
  cart.clear()
  await navigateTo('/checkout/success')
}
</script>

<template>
  <div class="container-page page-top">
    <UAlert
      color="neutral"
      variant="subtle"
      icon="i-lucide-info"
      title="Demo only, no payment taken"
      description="This checkout is a design mockup. No order is sent and no card details are collected."
      class="mb-8"
    />
    <h1 class="text-display-xl font-semibold text-highlighted">Checkout</h1>

    <ClientOnly>
      <div v-if="!cart.lines.length" class="mt-8 rounded-(--radius-card) bg-white p-10 text-center">
        <p class="font-display text-lg text-highlighted sm:text-2xl">Your cart is empty</p>
        <UButton to="/shop" class="mt-6">Browse the shop</UButton>
      </div>

      <form v-else class="mt-8 grid gap-8 xl:grid-cols-[minmax(0,1fr)_380px]" novalidate @submit.prevent="placeOrder">
        <div class="min-w-0 space-y-6">
          <section class="space-y-4 rounded-(--radius-card) bg-white p-6" aria-labelledby="contact-h">
            <h2 id="contact-h" class="text-display-md font-semibold">1. Contact</h2>
            <UFormField label="Full name" name="name" :error="errors.name" required>
              <UInput v-model="form.name" autocomplete="name" size="xl" />
            </UFormField>
            <div class="grid gap-4 sm:grid-cols-2">
              <UFormField label="Email" name="email" :error="errors.email" required>
                <UInput v-model="form.email" type="email" autocomplete="email" size="xl" />
              </UFormField>
              <UFormField label="Phone" name="phone" :error="errors.phone" required help="For delivery updates">
                <UInput v-model="form.phone" type="tel" autocomplete="tel" inputmode="tel" size="xl" />
              </UFormField>
            </div>
            <UCheckbox v-model="form.marketing" label="Email me new flavours and offers" />
          </section>

          <section class="space-y-4 rounded-(--radius-card) bg-white p-6" aria-labelledby="ship-h">
            <h2 id="ship-h" class="text-display-md font-semibold">2. Delivery or pickup</h2>
            <fieldset class="grid min-w-0 grid-cols-2 gap-2">
              <legend class="sr-only">Fulfilment method</legend>
              <label
                v-for="o in [{ v: 'delivery', l: 'Local delivery', i: 'i-lucide-truck' }, { v: 'pickup', l: 'Pickup in Nisku', i: 'i-lucide-store' }]"
                :key="o.v"
                class="relative flex min-h-11 cursor-pointer items-center gap-2 rounded-2xl border p-3 text-[13px] font-semibold sm:min-h-12 sm:text-sm has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-action"
                :class="cart.fulfilment === o.v ? 'border-ink ring-1 ring-ink' : 'border-hairline'"
              >
                <input v-model="cart.fulfilment" type="radio" name="fulfilment" :value="o.v" class="sr-only">
                <UIcon :name="o.i" class="size-5 text-ink" aria-hidden="true" /> {{ o.l }}
              </label>
            </fieldset>

            <div v-if="cart.fulfilment === 'delivery'" class="grid gap-4 sm:grid-cols-6">
              <UFormField label="Street address" name="address" :error="errors.address" required class="sm:col-span-4">
                <UInput v-model="form.address" autocomplete="address-line1" size="xl" />
              </UFormField>
              <UFormField label="Unit / suite" name="unit" class="sm:col-span-2">
                <UInput v-model="form.unit" autocomplete="address-line2" size="xl" />
              </UFormField>
              <UFormField label="City" name="city" class="sm:col-span-3">
                <UInput v-model="form.city" autocomplete="address-level2" size="xl" />
              </UFormField>
              <UFormField
                label="Postal code"
                name="postal"
                :error="errors.postal"
                required
                class="sm:col-span-3"
                :help="zone.status === 'in-zone' ? `✓ We deliver to ${zone.area}` : undefined"
              >
                <UInput v-model="form.postal" autocomplete="postal-code" maxlength="7" size="xl" @blur="form.postal = normalizePostal(form.postal)" />
              </UFormField>
              <UFormField label="Delivery notes" name="notes" class="sm:col-span-6">
                <UTextarea v-model="form.notes" :rows="2" placeholder="Buzzer code, leave at side door…" />
              </UFormField>
            </div>
            <p v-else class="rounded-xl bg-mist p-4 text-sm">
              <strong>Pickup:</strong> Nisku, AB. The pickup address and hours come with your order confirmation.
            </p>
          </section>

          <section class="space-y-4 rounded-(--radius-card) bg-white p-6" aria-labelledby="slot-h">
            <h2 id="slot-h" class="text-display-md font-semibold">3. {{ cart.fulfilment === 'delivery' ? 'Delivery' : 'Pickup' }} slot</h2>
            <fieldset class="min-w-0" :data-error="errors.slot ? '' : undefined" tabindex="-1">
              <legend class="mb-2 text-sm font-semibold">Date</legend>
              <div class="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
                <label
                  v-for="d in dates"
                  :key="d.iso"
                  class="relative flex w-20 shrink-0 flex-col items-center rounded-2xl border py-3 text-sm has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-action"
                  :class="d.closed ? 'cursor-not-allowed border-dashed border-hairline text-slate/70' : form.date === d.iso ? 'cursor-pointer border-ink bg-ink text-white' : 'cursor-pointer border-hairline bg-white'"
                  :title="d.closed"
                >
                  <input v-model="form.date" type="radio" name="date" :value="d.iso" :disabled="!!d.closed" class="sr-only">
                  <span class="text-xs uppercase opacity-80">{{ d.day }}</span>
                  <span class="font-semibold">{{ d.date }}</span>
                  <span v-if="d.closed" class="text-[10px] leading-none">Closed</span>
                </label>
              </div>
            </fieldset>
            <fieldset class="min-w-0">
              <legend class="mb-2 text-sm font-semibold">Time window <span class="font-normal text-muted">(Edmonton time)</span></legend>
              <div class="flex flex-wrap gap-2">
                <label
                  v-for="w in windows"
                  :key="w.label"
                  class="relative inline-flex min-h-10 items-center rounded-full border px-3.5 text-[13px] font-medium sm:min-h-11 sm:px-4 sm:text-sm has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-action"
                  :class="w.disabled ? 'cursor-not-allowed border-dashed border-hairline text-slate/60 line-through' : form.window === w.label ? 'cursor-pointer border-ink bg-ink text-white' : 'cursor-pointer border-hairline bg-white'"
                >
                  <input v-model="form.window" type="radio" name="window" :value="w.label" :disabled="w.disabled" class="sr-only">{{ w.label }}
                </label>
              </div>
            </fieldset>
            <p v-if="errors.slot" class="text-sm text-error" role="alert">{{ errors.slot }}</p>
          </section>

          <section class="space-y-3 rounded-(--radius-card) border-2 border-dashed border-hairline p-6" aria-labelledby="pay-h">
            <h2 id="pay-h" class="text-display-md font-semibold">4. Payment</h2>
            <p class="text-sm text-muted">
              In the live store this is a secure Stripe payment step (cards, Apple Pay, Google Pay).
              <strong>Nothing is collected in this demo.</strong>
            </p>
          </section>
        </div>

        <aside class="h-fit space-y-5 rounded-(--radius-card) bg-white p-6 xl:sticky xl:top-24" aria-label="Order summary">
          <h2 class="text-display-md font-semibold">Order summary</h2>
          <ul class="divide-y divide-default">
            <li v-for="l in cart.lines" :key="l.key" class="flex gap-3 py-3 text-sm">
              <NuxtImg fit="inside" format="webp" :src="l.image" alt="" width="160" height="200" class="aspect-[4/5] w-12 rounded-lg bg-mist object-contain" loading="lazy" />
              <div class="flex-1">
                <p class="font-semibold">{{ l.qty }} × {{ l.name }}</p>
                <p class="text-muted">{{ l.sizeLabel }} · {{ l.flavourLabel }}<template v-if="l.purchase === 'subscribe'"> · every {{ l.frequency }} wk</template></p>
              </div>
              <p class="font-medium">{{ formatCAD(lineTotal(l)) }}</p>
            </li>
          </ul>
          <CartSummary pending-label="Add your postal code" />
          <UButton type="submit" block size="xl" :loading="placing" icon="i-lucide-lock">Place order (demo)</UButton>
          <p class="text-center text-xs text-muted">Demo only, no payment taken.</p>
        </aside>
      </form>

      <template #fallback>
        <div class="mt-8 h-96 animate-pulse rounded-(--radius-card) bg-white" />
      </template>
    </ClientOnly>
  </div>
</template>
