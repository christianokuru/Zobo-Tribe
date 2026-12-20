<template>
  <UApp :toaster="{ position: 'top-center', duration: 3500 }">
    <NuxtPwaManifest />
    <NuxtLoadingIndicator color="#d4941a" />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
