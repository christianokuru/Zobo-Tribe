<template>
  <div class="min-h-dvh bg-mist">
    <a href="#main" class="sr-only z-50 rounded-full bg-white px-4 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to content</a>
    <div class="mx-auto flex max-w-[1600px] gap-4 lg:p-4">
      <LayoutAppSidebar class="hidden lg:flex" />
      <div class="flex min-w-0 flex-1 flex-col">
        <LayoutAppHeader />
        <main id="main" class="flex-1 pb-6 lg:pb-4">
          <slot />
        </main>
        <LayoutAppFooter />
      </div>
    </div>
    <LayoutMobileBottomBar />
    <CartDrawer />
    <LayoutPwaInstallPrompt />
  </div>
</template>
