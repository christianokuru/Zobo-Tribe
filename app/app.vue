<template>
  <UApp :toaster="{ position: 'bottom-center', duration: 3500 }">
    <NuxtPwaManifest />
    <NuxtLoadingIndicator color="#c8204f" />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
