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
const error = ref('')
function submit() {
  if (!form.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || form.message.length < 5) {
    error.value = 'Please fill in your name, a valid email and a message.'
    return
  }
  error.value = ''
  sent.value = true
}
</script>

<template>
  <div class="container-page py-10 md:py-14">
    <UiSectionHeading as="h1" eyebrow="Contact & FAQ" title="We’re here to help" subtitle="Quick answers below, or send us a message." />

    <div class="mt-10 grid gap-10 lg:grid-cols-[1.3fr_1fr]">
      <section aria-labelledby="faq-title">
        <h2 id="faq-title" class="text-display-md font-semibold text-highlighted">Frequently asked</h2>
        <UAccordion class="mt-4 rounded-(--radius-card) bg-white px-5" :items="faqs" :ui="{ trigger: 'text-base py-4', body: 'text-muted' }" />
      </section>

      <section aria-labelledby="msg-title" class="space-y-6">
        <div class="rounded-(--radius-card) bg-white p-6 shadow-(--shadow-soft)">
          <h2 id="msg-title" class="text-display-md font-semibold text-highlighted">Send a message</h2>
          <p v-if="sent" class="mt-4 rounded-xl bg-hibiscus-50 p-4 text-sm" role="status">Thanks! (Demo — no message was sent.)</p>
          <form v-else class="mt-4 space-y-4" novalidate @submit.prevent="submit">
            <UFormField label="Name" name="name" required><UInput v-model="form.name" autocomplete="name" size="lg" /></UFormField>
            <UFormField label="Email" name="email" required><UInput v-model="form.email" type="email" autocomplete="email" size="lg" /></UFormField>
            <UFormField label="Message" name="message" required><UTextarea v-model="form.message" :rows="4" :maxlength="1000" /></UFormField>
            <p v-if="error" class="text-sm text-error" role="alert">{{ error }}</p>
            <UButton type="submit" block>Send message</UButton>
          </form>
        </div>
        <ul class="space-y-3 text-sm">
          <li class="flex items-center gap-3"><UIcon name="i-lucide-map-pin" class="size-5 text-hibiscus-800" aria-hidden="true" /> Nisku, Alberta (pickup address: placeholder)</li>
          <li class="flex items-center gap-3"><UIcon name="i-lucide-mail" class="size-5 text-hibiscus-800" aria-hidden="true" /> hello@example.com (placeholder)</li>
          <li class="flex items-center gap-3"><UIcon name="i-simple-icons-whatsapp" class="size-5 text-hibiscus-800" aria-hidden="true" /> WhatsApp: placeholder number</li>
        </ul>
      </section>
    </div>
  </div>
</template>
