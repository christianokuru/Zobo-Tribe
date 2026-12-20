<script setup lang="ts">
// Bottom bar (md:hidden) is absent on checkout; product pages have their own sticky CTA.
const route = useRoute()
const spaceForBar = computed(() => !route.path.startsWith('/checkout'))
</script>

<template>
  <footer class="mx-(--spacing-gutter) rounded-(--radius-card) bg-white px-6 py-10 text-xs text-slate lg:mx-0" :class="spaceForBar ? 'mb-24 md:mb-6 lg:mb-0' : 'mb-6 lg:mb-0'">
    <div class="grid gap-8 md:grid-cols-4">
      <div class="md:col-span-2">
        <UiBrandLogo />
        <p class="mt-4 max-w-sm leading-relaxed">Hibiscus drinks with African roots, made in Nisku, Alberta. Delivering chilled across the Edmonton area.</p>
        <!-- TODO(client): real social links -->
        <div class="mt-4 flex gap-1">
          <UButton icon="i-simple-icons-instagram" color="neutral" variant="ghost" size="md" class="size-11 justify-center" to="#" aria-label="Instagram (placeholder link)" />
          <UButton icon="i-simple-icons-tiktok" color="neutral" variant="ghost" size="md" class="size-11 justify-center" to="#" aria-label="TikTok (placeholder link)" />
          <UButton icon="i-simple-icons-facebook" color="neutral" variant="ghost" size="md" class="size-11 justify-center" to="#" aria-label="Facebook (placeholder link)" />
        </div>
      </div>
      <nav aria-label="Footer">
        <h2 class="font-sans text-xs font-semibold text-ink">Shop</h2>
        <ul class="mt-2">
          <li v-for="item in mainNav.slice(1)" :key="item.to"><NuxtLink :to="item.to" class="inline-block py-2 hover:text-ink hover:underline">{{ item.label }}</NuxtLink></li>
        </ul>
      </nav>
      <div>
        <h2 class="font-sans text-xs font-semibold text-ink">Pickup</h2>
        <address class="mt-3 not-italic leading-relaxed">Nisku, Alberta, Canada<br>Address & hours: placeholder</address>
      </div>
    </div>
    <p class="mt-10 border-t border-control pt-5">© {{ new Date().getFullYear() }} ZoboTribe · Design mockup, demo only. No real orders or payments.</p>
  </footer>
</template>
