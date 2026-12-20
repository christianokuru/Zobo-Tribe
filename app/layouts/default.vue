<template>
  <div class="flex min-h-dvh flex-col">
    <a href="#main" class="sr-only z-50 rounded-full bg-white px-4 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to content</a>
    <LayoutAnnouncementBar />
    <LayoutAppHeader />
    <main id="main" class="flex-1 pb-20 md:pb-0">
      <slot />
    </main>
    <LayoutAppFooter />
    <LayoutMobileBottomBar />
    <CartDrawer />
    <LayoutPwaInstallPrompt />
  </div>
</template>
