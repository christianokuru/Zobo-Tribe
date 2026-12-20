<template>
  <UApp :toaster="{ position: 'bottom-center', duration: 3500 }">
    <NuxtPwaManifest />
    <NuxtLoadingIndicator color="#d4941a" />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
