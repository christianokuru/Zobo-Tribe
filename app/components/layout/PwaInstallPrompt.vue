<script setup lang="ts">
const { $pwa } = useNuxtApp()
const dismissed = useLocalStorageFlag('zt_pwa_dismissed')
const show = computed(() => !!$pwa?.showInstallPrompt && !$pwa?.isPWAInstalled && !dismissed.value)

function useLocalStorageFlag(key: string) {
  const v = ref(false)
  onMounted(() => { v.value = localStorage.getItem(key) === '1' })
  watch(v, val => val && localStorage.setItem(key, '1'))
  return v
}
</script>

<template>
  <ClientOnly>
    <div
      v-if="show"
      role="dialog"
      aria-label="Install the ZoboTribe app"
      class="fixed inset-x-3 bottom-20 z-50 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-(--shadow-lift) md:bottom-6 md:left-auto md:right-6 md:w-96"
    >
      <img src="/icons/pwa-192.png" alt="" class="size-11 rounded-xl" width="44" height="44">
      <div class="flex-1 text-sm">
        <p class="font-semibold text-highlighted">Add ZoboTribe to your home screen</p>
        <p class="text-muted">Reorder in two taps.</p>
      </div>
      <UButton size="sm" @click="$pwa?.install()">Install</UButton>
      <UButton size="sm" color="neutral" variant="ghost" icon="i-lucide-x" aria-label="Dismiss" @click="dismissed = true; $pwa?.cancelInstall()" />
    </div>
  </ClientOnly>
</template>
