<template>
  <footer class="bg-hibiscus-950 text-cream-100">
    <div class="container-page grid gap-10 py-14 md:grid-cols-4">
      <div class="md:col-span-2">
        <UiBrandLogo light />
        <p class="mt-4 max-w-sm text-sm text-cream-200/80">
          Hibiscus drinks with African roots, made in Nisku, Alberta. Delivering across the Edmonton area.
        </p>
        <!-- TODO(client): real social links -->
        <div class="mt-6 flex gap-2">
          <UButton icon="i-simple-icons-instagram" color="neutral" variant="ghost" size="md" class="text-cream-100" to="#" aria-label="Instagram (placeholder link)" />
          <UButton icon="i-simple-icons-tiktok" color="neutral" variant="ghost" size="md" class="text-cream-100" to="#" aria-label="TikTok (placeholder link)" />
          <UButton icon="i-simple-icons-facebook" color="neutral" variant="ghost" size="md" class="text-cream-100" to="#" aria-label="Facebook (placeholder link)" />
        </div>
      </div>
      <nav aria-label="Footer">
        <h2 class="font-sans text-sm font-semibold uppercase tracking-widest text-gold-300">Explore</h2>
        <ul class="mt-4 space-y-2 text-sm">
          <li v-for="item in mainNav" :key="item.to">
            <NuxtLink :to="item.to" class="text-cream-200/90 hover:text-white">{{ item.label }}</NuxtLink>
          </li>
        </ul>
      </nav>
      <div>
        <h2 class="font-sans text-sm font-semibold uppercase tracking-widest text-gold-300">Visit / pickup</h2>
        <address class="mt-4 text-sm not-italic text-cream-200/90">
          Nisku, Alberta, Canada<br>
          <span class="text-cream-200/60">Full address & hours: placeholder</span>
        </address>
      </div>
    </div>
    <div class="border-t border-white/10">
      <p class="container-page py-5 text-xs text-cream-200/60">
        © {{ new Date().getFullYear() }} ZoboTribe · Design mockup by your developer — demo only, no real orders or payments.
      </p>
    </div>
  </footer>
</template>
