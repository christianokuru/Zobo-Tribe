<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
useHead({ title: props.error.statusCode === 404 ? 'Page not found' : 'Something went wrong' })
</script>

<template>
  <UApp>
    <NuxtLayout>
      <section class="container-page page-top text-center">
        <p class="eyebrow">Error {{ error.statusCode }}</p>
        <h1 class="mt-3 text-display-xl font-semibold text-highlighted">
          {{ error.statusCode === 404 ? 'This page went missing' : 'Something went wrong' }}
        </h1>
        <p class="mx-auto mt-4 max-w-md text-muted">Let’s get you back to the good stuff.</p>
        <UButton class="mt-8" @click="clearError({ redirect: '/shop' })">Back to the shop</UButton>
      </section>
    </NuxtLayout>
  </UApp>
</template>
