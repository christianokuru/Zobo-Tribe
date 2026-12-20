<script setup lang="ts">
usePageSeo({
  title: 'Wholesale & events',
  description: 'Zobo for cafés, restaurants, weddings, church events and parties across Edmonton. Request a quote from ZoboTribe.',
})

const types = [
  { value: 'cafe', label: 'Café' },
  { value: 'restaurant', label: 'Restaurant' },
  { value: 'retail', label: 'Shop / grocery' },
  { value: 'wedding', label: 'Wedding' },
  { value: 'party', label: 'Party / celebration' },
  { value: 'corporate', label: 'Corporate / church event' },
]
const perks = [
  { icon: 'i-lucide-store', title: 'Cafés & restaurants', text: 'Recurring wholesale orders with simple invoicing.' },
  { icon: 'i-lucide-heart', title: 'Weddings', text: 'Dispensers or bottles, timed for your big day.' },
  { icon: 'i-lucide-party-popper', title: 'Parties & events', text: 'Birthdays, owambes, church and office events.' },
]

const initial = () => ({ type: 'cafe', name: '', business: '', email: '', phone: '', quantity: 24, date: '', message: '', website: '' })
const form = reactive(initial())
const errors = ref<Record<string, string>>({})
const sent = ref(false)
const sending = ref(false)
const today = new Date().toISOString().slice(0, 10)

async function submit() {
  const e: Record<string, string> = {}
  if (form.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email.'
  if (!form.quantity || form.quantity < 1) e.quantity = 'Roughly how many bottles?'
  if (form.message.length > 1000) e.message = 'Please keep it under 1000 characters.'
  errors.value = e
  if (Object.keys(e).length) return
  if (form.website) return // honeypot: bots fill hidden fields
  sending.value = true
  await new Promise(r => setTimeout(r, 700)) // demo: no request is sent
  sending.value = false
  sent.value = true
  Object.assign(form, initial())
}
</script>

<template>
  <div>
    <section class="container-page page-top !pb-0">
      <div class="bento bg-ink px-6 py-14 text-white md:px-12 md:py-20">
        <p class="eyebrow !text-[#ffb27a]">Wholesale & events</p>
        <h1 class="mt-3 max-w-3xl text-display-xl font-semibold">Zobo for your café, menu or celebration</h1>
        <p class="mt-4 max-w-xl text-lg text-white/75">Tell us what you need and we’ll come back with a quote. Bottles, dispensers and custom quantities.</p>
      </div>
    </section>

    <div class="container-page section grid gap-10 lg:grid-cols-[1fr_1.2fr]">
      <div class="space-y-6">
        <div v-for="(p, i) in perks" :key="p.title" data-aos="fade-up" :data-aos-delay="i * 50" class="flex gap-4">
          <span class="grid size-12 shrink-0 place-items-center rounded-full bg-white text-ink">
            <UIcon :name="p.icon" class="size-6" aria-hidden="true" />
          </span>
          <div>
            <h2 class="text-base font-semibold text-highlighted sm:text-xl">{{ p.title }}</h2>
            <p class="text-muted">{{ p.text }}</p>
          </div>
        </div>
        <p class="text-sm text-muted">Minimums, pricing tiers and lead times: placeholder — to be confirmed by ZoboTribe.</p>
      </div>

      <div data-aos="fade-up" data-aos-delay="100" class="rounded-(--radius-card) bg-white p-6 md:p-8">
        <div v-if="sent" class="py-10 text-center" role="status">
          <UIcon name="i-lucide-mail-check" class="size-12 text-ink" aria-hidden="true" />
          <h2 class="mt-4 text-display-md font-semibold">Thanks — request received!</h2>
          <p class="mt-2 text-muted">Demo only: nothing was sent. In the live site this goes to the owner’s inbox.</p>
          <UButton class="mt-6" color="neutral" variant="outline" @click="sent = false">Send another</UButton>
        </div>
        <form v-else class="space-y-4" novalidate @submit.prevent="submit">
          <h2 class="text-display-md font-semibold">Request a quote</h2>
          <UFormField label="What’s it for?" name="type">
            <USelect v-model="form.type" :items="types" size="xl" />
          </UFormField>
          <div class="grid gap-4 sm:grid-cols-2">
            <UFormField label="Your name" name="name" :error="errors.name" required>
              <UInput v-model="form.name" autocomplete="name" size="xl" />
            </UFormField>
            <UFormField label="Business / event name" name="business">
              <UInput v-model="form.business" autocomplete="organization" size="xl" />
            </UFormField>
            <UFormField label="Email" name="email" :error="errors.email" required>
              <UInput v-model="form.email" type="email" autocomplete="email" size="xl" />
            </UFormField>
            <UFormField label="Phone" name="phone">
              <UInput v-model="form.phone" type="tel" autocomplete="tel" size="xl" />
            </UFormField>
            <UFormField label="Approx. quantity (bottles)" name="quantity" :error="errors.quantity" required>
              <UInputNumber v-model="form.quantity" :min="1" :max="5000" :step="6" size="xl" class="w-full" />
            </UFormField>
            <UFormField label="Date needed" name="date">
              <UInput v-model="form.date" type="date" :min="today" size="xl" />
            </UFormField>
          </div>
          <UFormField label="Message" name="message" :error="errors.message" :help="`${form.message.length}/1000`">
            <UTextarea v-model="form.message" :rows="4" :maxlength="1000" placeholder="Flavours, venue, delivery details…" />
          </UFormField>
          <div class="sr-only" aria-hidden="true">
            <label for="website">Leave this empty</label>
            <input id="website" v-model="form.website" name="website" tabindex="-1" autocomplete="off">
          </div>
          <UButton type="submit" size="xl" block :loading="sending">Send request</UButton>
          <p class="text-center text-xs text-muted">Demo form — nothing is sent.</p>
        </form>
      </div>
    </div>
  </div>
</template>
