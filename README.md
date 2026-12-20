# ZoboTribe: e-commerce mockup

A clickable **front-end-only** mockup of an online store for ZoboTribe, a zobo (hibiscus) drink brand in Nisku, near Edmonton, Alberta.
There's no backend, no real orders and no payments. Everything runs in the browser.

**Stack:** Nuxt 4 · Nuxt UI 4 · Tailwind CSS 4 · Pinia (persisted cart) · @nuxt/image · @vite-pwa/nuxt (installable PWA) · TypeScript. Prices are in CAD.
Built mobile first and prerendered to static files, served by **Cloudflare Workers Static Assets**.

## UI iterations

| Version | Look | Live demo | Code |
|---|---|---|---|
| v1 "Warm hibiscus" | Cream, burgundy and gold, Fraunces serif, full-width sections | https://zobotribe-mockup.okuruchristian.workers.dev | commit `d544c2f` |
| v2 "Studio bento" (current) | Apple-style tokens from the supplied DESIGN.md: white and #f5f5f7 surfaces, 28px bento cards, no shadows, SF Pro/Inter type, hibiscus-red price pills and buttons (client override of the spec blue), sidebar layout | https://zobotribe-v2.okuruchristian.workers.dev | this branch |

To compare: `git checkout d544c2f` (v1) or deploy a version under its own Worker name with `wrangler deploy -c wrangler.embedded.jsonc --name zobotribe-vN`.

## Run

```bash
pnpm install
pnpm dev            # http://localhost:3000
```

## Build & preview

```bash
pnpm build          # nuxt generate → .output/public (all pages prerendered, images optimised to WebP)
pnpm preview        # serve the static build locally
pnpm typecheck
pnpm images         # regenerate placeholder images (scripts/generate-placeholders.mjs)
```

> The PWA service worker only registers in the production build (`pnpm build` + `pnpm preview`), not in `dev`.

## Deploy to Cloudflare Workers

`wrangler.jsonc` serves `.output/public` as static assets (no Worker code needed).

```bash
pnpm dlx wrangler login        # once
pnpm deploy                    # = nuxt generate && wrangler deploy
```

Set `NUXT_PUBLIC_SITE_URL` (for canonical and Open Graph URLs) before building, e.g. `NUXT_PUBLIC_SITE_URL=https://zobotribe.ca pnpm deploy`.
**Fallback (used for the live demos):** `pnpm deploy:embedded` bundles the HTML, JS, CSS and fonts into the Worker script, with no separate asset upload step (useful where the assets upload API is blocked, e.g. behind a proxy). Images are kept out of the bundle:
- `scripts/upload-media-r2.mjs` uploads `/images/*` and the prerendered `/_ipx/*` variants to the R2 bucket `zobotribe-media` through the Cloudflare REST API (needs `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN`).
- The Worker serves them through the `MEDIA` binding, behind the edge cache, so repeat views don't cost R2 reads.
- Result: the Worker is about 0.8 MB gzip instead of 4.8 MB.
- One-time setup: `wrangler r2 bucket create zobotribe-media`.

Security and cache headers live in `public/_headers`. `public/robots.txt` blocks indexing while this is a mockup.

## Project structure

```
app/
  assets/css/main.css    Design tokens (@theme): colours, type scale, radius, spacing, rings
  app.config.ts          Maps tokens to Nuxt UI (primary=hibiscus #8b1c3e)
  components/
    layout/              Sidebar (+ SidebarNav), header, footer, mobile bottom bar, PWA install prompt
    ui/                  BentoTile, BrandLogo, SectionHeading, PriceTag, OptionPills, PlaceholderNote
    product/             ProductCard, ProductGrid, ProductGallery, PurchaseOptions, CategoryPills, FavouriteButton
    cart/                CartDrawer, CartLineItem, CartSummary, BundleProgress, FulfilmentPicker, PostalCodeCheck
    home/                Home page sections
  composables/           useProducts, useAddToCart, useDeliveryZones, useDeliverySlots, usePageSeo, useHydrated
  stores/                cart and favourites (persisted to localStorage), order (last demo order, sessionStorage)
  data/products.ts       ALL demo products (placeholder names, prices, images)
  utils/pricing.ts       Pure pricing rules (subscribe %, mix-6 deal, delivery, GST), reusable server-side later
  pages/                 index, shop, products/[slug], cart, checkout/, about, wholesale, contact
  layouts/default.vue
scripts/generate-placeholders.mjs   Generates branded placeholder images + PWA icons + OG image
```

## What's included

- Home: hero, best sellers, bundle offer, subscribe & save strip, how it's made, labelled testimonial placeholders, delivery area and postal code check, Instagram-style gallery placeholder
- Shop: category filters (single bottles, bundles, party packs) and sorting, both stored in the URL so they can be shared. Quick add to cart.
- Product page: image gallery, size and flavour options, quantity, one-time vs subscribe & save (every 1, 2 or 4 weeks), ingredients and storage, related products, JSON-LD product schema, sticky add-to-cart bar on mobile
- Cart drawer and cart page: progress toward the "mix any 6" deal, discounts shown line by line, delivery vs pickup, postal code check against a demo list of Edmonton-area codes, GST
- Checkout (demo): contact, address, delivery slot picker, order summary, a fake "Place order" that leads to a success page. A "Demo only, no payment taken" notice is shown.
- About, Wholesale & events (quote form with a honeypot field against spam), Contact and FAQ (accordion)
- Toast on add to cart, sticky mobile bottom bar with cart count, installable PWA, SEO and Open Graph tags per page, skip link, labelled form fields, keyboard-friendly radio controls, support for reduced motion

## Placeholders: content needed from the client

| Item | Where |
|---|---|
| Real product names, descriptions, prices, sizes, flavours | `app/data/products.ts` |
| Product and lifestyle photography. All 9 products plus the About photos and the Instagram tile use untagged AI concept images (ChatGPT and Nano Banana), not real photos (rebuild with `node scripts/prepare-concept-images.mjs <dir>`; add `--tag` to label them). The rest are generated illustrations watermarked "placeholder". | `public/images/concept/`, `public/images/**`, `scripts/generate-placeholders.mjs` |
| Ingredients, allergens, nutrition facts, shelf life and storage | `app/data/products.ts` |
| Discount levels, delivery fee, free-delivery threshold | `app/utils/pricing.ts` |
| Real delivery zones, days, time windows and cut-offs | `app/composables/useDeliveryZones.ts`, `useDeliverySlots.ts` |
| Pickup address and hours, email, phone or WhatsApp, social links | `AppFooter.vue`, `contact.vue` |
| Founder story, sourcing details, brand values | `app/pages/about.vue` |
| How-it's-made steps (process copy) | `app/pages/index.vue` |
| Genuine customer reviews (none were invented) | `app/pages/index.vue` |
| Instagram handle and live feed | `app/pages/index.vue` |
| FAQ answers | `app/pages/contact.vue` |
| Wholesale minimums, pricing tiers, lead times | `app/pages/wholesale.vue` |
| Logo and brand assets (current logo is a stand-in) | `public/favicon.svg`, `public/icons/*` |

## Roadmap for the real store

- **Hosting:** Nuxt SSR on Cloudflare Workers, with Neon Postgres reached through **Hyperdrive** and Drizzle ORM
- **Auth:** Better Auth (accounts, saved addresses, subscription management)
- **Payments:** Stripe in CAD (cards, Apple Pay, Google Pay). Recurring billing for subscriptions through Stripe Billing.
- **Security:** recompute totals on the server with `utils/pricing.ts` and never trust prices sent from the browser. Verify Stripe webhooks, add Turnstile to the forms, rate limit the APIs.
- **Images:** switch @nuxt/image to the Cloudflare Images provider. With the static build, images shown only on the client must reuse sizes that were prerendered.
- **Ops:** admin for orders and delivery slots, transactional email (Resend), delivery route export
