import { products } from './app/data/products'

const SITE_NAME = 'ZoboTribe'
const THEME = '#3d0b1e' // wine (v3)

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  devtools: { enabled: true },

  modules: [
    '@nuxt/ui',
    '@nuxt/image',
    '@pinia/nuxt',
    'pinia-plugin-persistedstate/nuxt',
    '@vite-pwa/nuxt',
  ],

  css: ['~/assets/css/main.css'],

  // Light, warm brand look only (no dark mode in the mockup).
  ui: { colorMode: false },

  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'en-CA' },
      titleTemplate: `%s · ${SITE_NAME}`,
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'theme-color', content: THEME },
        { name: 'apple-mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-status-bar-style', content: 'default' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/icons/apple-touch-icon.png' },
      ],
    },
  },

  runtimeConfig: {
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://zobotribe-mockup.workers.dev',
      siteName: SITE_NAME,
    },
  },

  fonts: {
    defaults: { weights: [400, 500, 600, 700], styles: ['normal'], subsets: ['latin'] },
  },

  icon: {
    serverBundle: 'local',
    clientBundle: { scan: true, sizeLimitKb: 256 },
  },

  image: {
    quality: 70, // lighter for mobile data
    format: ['webp'],
    screens: { xs: 320, sm: 640, md: 768, lg: 1024, xl: 1280 },
  },

  piniaPluginPersistedstate: { storage: 'localStorage', key: 'zt_%id' },

  // Fully static output for Cloudflare Workers Static Assets.
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: [
        '/', '/shop', '/cart', '/checkout', '/checkout/success', '/__not-found',
        ...products.map(p => `/products/${p.slug}`),
        // Cart/checkout thumbnails render client-side only, so prerender their image variants explicitly.
        ...products.flatMap(p => ['160x200', '320x400'].map(s => `/_ipx/f_webp&q_70&fit_inside&s_${s}${p.images[0]}`)),
      ],
    },
  },

  pwa: {
    registerType: 'autoUpdate',
    manifest: {
      name: `${SITE_NAME} · Real zobo, made in Alberta`,
      short_name: SITE_NAME,
      description: 'Hibiscus (zobo) drinks, delivered across the Edmonton area. Demo store.',
      theme_color: THEME,
      background_color: '#f9e6ea',
      display: 'standalone',
      start_url: '/',
      scope: '/',
      lang: 'en-CA',
      categories: ['food', 'shopping'],
      icons: [
        { src: '/icons/pwa-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icons/pwa-512.png', sizes: '512x512', type: 'image/png' },
        { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    },
    generateSW: {
      // Precache only the app shell. Pages are cached as they're visited (NetworkFirst),
      // so a first visit on mobile data isn't spent downloading every page's HTML.
      navigateFallback: null,
      globPatterns: ['_nuxt/**/*.{js,css,woff2}', 'favicon.svg', 'icons/*.png'],
      globIgnores: ['**/_ipx/**', 'images/**'],
      runtimeCaching: [
        {
          urlPattern: ({ request }) => request.mode === 'navigate',
          handler: 'NetworkFirst',
          options: { cacheName: 'zt-pages', networkTimeoutSeconds: 4, expiration: { maxEntries: 30 } },
        },
        {
          urlPattern: ({ url }) => url.pathname.startsWith('/_ipx/') || url.pathname.startsWith('/images/'),
          handler: 'CacheFirst',
          options: {
            cacheName: 'zt-images',
            expiration: { maxEntries: 150, maxAgeSeconds: 60 * 60 * 24 * 30 },
          },
        },
      ],
    },
    client: { installPrompt: true },
    devOptions: { enabled: false },
  },
})
