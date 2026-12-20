<script setup lang="ts">
/**
 * Catch-all "not found" page. Prerendered at /__not-found and copied to 404.html
 * after generate (scripts/postgenerate.mjs), so the static host serves real content
 * and the client hydrates the same component (UI-33). The host sets the 404 status.
 */
usePageSeo({ title: 'Page not found', description: 'This page could not be found.' })
useHead({ meta: [{ name: 'robots', content: 'noindex' }] })
</script>

<template>
  <section class="container-page page-top text-center">
    <p class="eyebrow">Error 404</p>
    <h1 class="mt-3 text-display-xl font-semibold text-highlighted">This page went missing</h1>
    <p class="mx-auto mt-4 max-w-md text-muted">Let’s get you back to the good stuff.</p>
    <UButton to="/shop" class="mt-8">Back to the shop</UButton>
  </section>
</template>
