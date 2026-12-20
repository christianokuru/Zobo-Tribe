<script setup lang="ts">
usePageSeo({ title: 'Contact & FAQ', description: 'Questions about delivery, subscriptions, storage or events? Get in touch with ZoboTribe.' })

// TODO(client): confirm every answer below.
const faqs = [
  { label: 'What is zobo?', content: 'Zobo is a popular West African drink made from dried hibiscus (roselle) petals, often spiced with ginger and fruit. It’s also known as sobolo, bissap or roselle drink.' },
  { label: 'Where do you deliver?', content: `Placeholder: ${DELIVERY_AREAS.join(', ')}. Use the postal code checker in your cart to confirm.` },
  { label: 'How much is delivery?', content: `Placeholder: ${formatCAD(PRICING.deliveryFee)} flat, free over ${formatCAD(PRICING.freeDeliveryThreshold)}. Pickup in Nisku is free.` },
  { label: 'How does Subscribe & save work?', content: `Placeholder: choose delivery every 1, 2 or 4 weeks and save ${PRICING.subscribeDiscount * 100}%. Skip, pause or cancel anytime from your account.` },
  { label: 'How long does zobo keep?', content: 'Placeholder: keep refrigerated and enjoy within the date on the bottle. Shake before serving.' },
  { label: 'Do you cater weddings and events?', content: 'Yes — see the Wholesale & events page to request a quote.' },
  { label: 'Are your drinks suitable for allergies or diets?', content: 'Placeholder: full ingredient and allergen information to be provided by ZoboTribe.' },
]

const form = reactive({ name: '', email: '', message: '' })
const sent = ref(false)
// Per-field errors, re-checked live after the first submit (UI-20)
const errors = ref<Record<string, string>>({})
const submitted = ref(false)
function validate() {
  const e: Record<string, string> = {}
  if (form.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email.'
  if (form.message.trim().length < 5) e.message = 'Write a short message (5+ characters).'
  errors.value = e
  return !Object.keys(e).length
}
watch(form, () => { if (submitted.value) validate() }, { deep: true })
function submit() {
  submitted.value = true
  if (!validate()) {
    nextTick(() => document.querySelector<HTMLElement>('#contact-form [aria-invalid="true"]')?.focus())
    return
  }
  sent.value = true
}
</script>

<template>
  <div class="container-page page-top">
    <UiSectionHeading as="h1" eyebrow="Contact & FAQ" title="We’re here to help" subtitle="Quick answers below, or send us a message." />

    <div class="mt-10 grid gap-10 lg:grid-cols-[1.3fr_1fr]">
      <section data-aos="fade-up" aria-labelledby="faq-title">
        <h2 id="faq-title" class="text-display-md font-semibold text-highlighted">Frequently asked</h2>
        <UAccordion class="mt-4 rounded-(--radius-card) bg-white px-5" :items="faqs" :ui="{ trigger: 'text-base py-4', body: 'text-muted' }" />
      </section>

      <section data-aos="fade-up" data-aos-delay="100" aria-labelledby="msg-title" class="space-y-6">
        <div class="rounded-(--radius-card) bg-white p-6">
          <h2 id="msg-title" class="text-display-md font-semibold text-highlighted">Send a message</h2>
          <p v-if="sent" class="mt-4 rounded-xl bg-mist p-4 text-sm" role="status">Thanks! (Demo — no message was sent.)</p>
          <form v-else id="contact-form" class="mt-4 space-y-4" novalidate @submit.prevent="submit">
            <UFormField label="Name" name="name" :error="errors.name" required><UInput v-model="form.name" autocomplete="name" size="xl" /></UFormField>
            <UFormField label="Email" name="email" :error="errors.email" required><UInput v-model="form.email" type="email" autocomplete="email" size="xl" /></UFormField>
            <UFormField label="Message" name="message" :error="errors.message" required><UTextarea v-model="form.message" :rows="4" :maxlength="1000" /></UFormField>
            <UButton type="submit" block>Send message</UButton>
          </form>
        </div>
        <ul class="space-y-3 text-sm">
          <li class="flex items-center gap-3"><UIcon name="i-lucide-map-pin" class="size-5 text-ink" aria-hidden="true" /> Nisku, Alberta (pickup address: placeholder)</li>
          <li class="flex items-center gap-3"><UIcon name="i-lucide-mail" class="size-5 text-ink" aria-hidden="true" /> hello@example.com (placeholder)</li>
          <li class="flex items-center gap-3"><UIcon name="i-simple-icons-whatsapp" class="size-5 text-ink" aria-hidden="true" /> WhatsApp: placeholder number</li>
        </ul>
      </section>
    </div>
  </div>
</template>
