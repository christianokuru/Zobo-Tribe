<template>
  <div class="min-h-dvh bg-mist lg:bg-frame lg:p-5">
    <a href="#main" class="sr-only z-50 rounded-full bg-white px-4 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to content</a>
    <!-- Desktop: the whole site sits in one rounded "poster" frame (as in the reference) -->
    <div class="mx-auto flex min-h-dvh max-w-[1440px] flex-col bg-mist lg:min-h-[calc(100dvh-2.5rem)] lg:overflow-clip lg:rounded-[40px] lg:ring-8 lg:ring-white/70">
      <LayoutAppHeader />
      <main id="main" class="flex-1">
        <slot />
      </main>
      <LayoutAppFooter />
    </div>
    <LayoutMobileBottomBar />
    <CartDrawer />
    <LayoutPwaInstallPrompt />
  </div>
</template>
