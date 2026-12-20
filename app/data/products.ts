/**
 * DEMO CATALOGUE — names, prices, copy and images are mockup content.
 * TODO(client): replace with real products, prices (CAD), ingredients,
 * nutrition/allergen info and photography before launch.
 *
 * Prices are stored in CAD cents to avoid floating-point errors.
 */
import type { Product, ProductFlavour } from '../types'

const core: ProductFlavour[] = [
  { id: 'classic', label: 'Classic Hibiscus' },
  { id: 'ginger', label: 'Ginger Kick' },
  { id: 'pineapple', label: 'Pineapple' },
]
const mixed: ProductFlavour[] = [
  { id: 'mixed', label: 'Mixed flavours' },
  ...core,
]

/** Regular 500 ml single-bottle price (cents). Bundle "was" prices are built from it. */
export const SINGLE_BOTTLE_PRICE = 700
const perBottle = (n: number) => n * SINGLE_BOTTLE_PRICE

const STORAGE_FRESH = 'Keep refrigerated (0–4 °C). Shake well before serving. Best enjoyed within 7 days of opening.'

export const products: Product[] = [
  {
    id: 'p-classic',
    slug: 'classic-zobo',
    name: 'Classic Zobo',
    tagline: 'The signature hibiscus blend',
    description:
      'Small-batch zobo, brewed with hibiscus, ginger and spice. Deep ruby, lightly sweet and best served ice cold.',
    category: 'single',
    sizes: [
      { id: '500ml', label: '500 ml', price: 650, bottles: 1 },
      { id: '1l', label: '1 L', price: 1100, bottles: 2 },
    ],
    flavours: [{ id: 'classic', label: 'Classic Hibiscus' }, { id: 'low-sugar', label: 'Low sugar' }],
    images: ['/images/concept/classic.webp'], // AI concept shot. TODO(client): real photos
    ingredients: ['Water', 'Dried hibiscus (zobo) petals', 'Cane sugar', 'Fresh ginger', 'Cloves'],
    storage: STORAGE_FRESH,
    subscribable: true,
    bestSeller: true,
    badge: 'Signature',
    tint: '#8b1c3e',
  },
  {
    id: 'p-ginger',
    slug: 'ginger-kick',
    name: 'Ginger Kick',
    tagline: 'Hibiscus with extra ginger heat',
    description:
      'Small-batch zobo with a bold, warming ginger finish. Brewed with hibiscus and spice, served chilled.',
    category: 'single',
    sizes: [
      { id: '500ml', label: '500 ml', price: 700, bottles: 1 },
      { id: '1l', label: '1 L', price: 1200, bottles: 2 },
    ],
    flavours: [{ id: 'ginger', label: 'Ginger Kick' }, { id: 'ginger-low', label: 'Ginger, low sugar' }],
    images: ['/images/concept/ginger.webp'],
    ingredients: ['Water', 'Dried hibiscus (zobo) petals', 'Fresh ginger', 'Cane sugar', 'Lemon'],
    storage: STORAGE_FRESH,
    subscribable: true,
    bestSeller: true,
    tint: '#b77213',
  },
  {
    id: 'p-pineapple',
    slug: 'pineapple-zobo',
    name: 'Pineapple Zobo',
    tagline: 'Tropical and bright',
    description:
      'Hibiscus brewed with pineapple for a softer, fruitier sip. Served chilled.',
    category: 'single',
    sizes: [
      { id: '500ml', label: '500 ml', price: 700, bottles: 1 },
      { id: '1l', label: '1 L', price: 1200, bottles: 2 },
    ],
    flavours: [{ id: 'pineapple', label: 'Pineapple' }, { id: 'pineapple-mint', label: 'Pineapple & mint' }],
    images: ['/images/concept/pineapple.webp'],
    ingredients: ['Water', 'Dried hibiscus (zobo) petals', 'Pineapple', 'Cane sugar', 'Cloves'],
    storage: STORAGE_FRESH,
    subscribable: true,
    bestSeller: true,
    tint: '#d4941a',
  },
  {
    id: 'p-mint',
    slug: 'mint-lime-cooler',
    name: 'Mint & Lime Cooler',
    tagline: 'A light, refreshing serve',
    description: 'A lighter hibiscus brew with fresh mint and lime. Served chilled.',
    category: 'single',
    sizes: [
      { id: '500ml', label: '500 ml', price: 700, bottles: 1 },
      { id: '1l', label: '1 L', price: 1200, bottles: 2 },
    ],
    flavours: [{ id: 'mint-lime', label: 'Mint & lime' }],
    images: ['/images/concept/mint.webp'],
    ingredients: ['Water', 'Dried hibiscus (zobo) petals', 'Mint', 'Lime', 'Cane sugar'],
    storage: STORAGE_FRESH,
    subscribable: true,
    tint: '#3f7a52',
  },
  {
    id: 'p-starter-6',
    slug: 'starter-6-pack',
    name: 'Starter 6-Pack',
    tagline: 'Mix your favourites',
    description:
      'Six 500 ml bottles in your choice of flavours. Made for the fridge at home.',
    category: 'bundle',
    sizes: [{ id: '6x500', label: '6 × 500 ml', price: 3600, compareAt: perBottle(6), bottles: 6 }],
    flavours: mixed,
    images: ['/images/concept/bundle6.webp'],
    ingredients: ['See individual flavours'],
    storage: STORAGE_FRESH,
    subscribable: true,
    bestSeller: true,
    tint: '#8b1c3e',
  },
  {
    id: 'p-family-12',
    slug: 'family-12-pack',
    name: 'Family 12-Pack',
    tagline: 'Stock up for the household',
    description: 'Twelve 500 ml bottles, mixed or single flavour.',
    category: 'bundle',
    sizes: [{ id: '12x500', label: '12 × 500 ml', price: 6600, compareAt: perBottle(12), bottles: 12 }],
    flavours: mixed,
    images: ['/images/concept/bundle12.webp'],
    ingredients: ['See individual flavours'],
    storage: STORAGE_FRESH,
    subscribable: true,
    tint: '#6e1833',
  },
  {
    id: 'p-sampler',
    slug: 'tasting-sampler',
    name: 'Tasting Sampler',
    tagline: 'Try every flavour',
    description: 'One 500 ml bottle of each flavour. A great first order or gift.',
    category: 'bundle',
    sizes: [{ id: '4x500', label: '4 × 500 ml', price: 2500, compareAt: 0 /* set below */, bottles: 4 }],
    flavours: [{ id: 'one-of-each', label: 'One of each' }],
    images: ['/images/concept/sampler.webp'],
    ingredients: ['See individual flavours'],
    storage: STORAGE_FRESH,
    subscribable: false,
    tint: '#b5284f',
  },
  {
    id: 'p-party-24',
    slug: 'party-pack-24',
    name: 'Party Pack (24)',
    tagline: 'Birthdays, celebrations, game nights',
    description:
      'Twenty-four chilled 500 ml bottles for gatherings. Mix flavours as you like.',
    category: 'party',
    sizes: [{ id: '24x500', label: '24 × 500 ml', price: 12000, compareAt: perBottle(24), bottles: 24 }],
    flavours: mixed,
    images: ['/images/concept/party24.webp'],
    ingredients: ['See individual flavours'],
    storage: STORAGE_FRESH,
    subscribable: false,
    tint: '#9a1d43',
  },
  {
    id: 'p-dispenser',
    slug: 'event-dispenser',
    name: 'Event Dispenser',
    tagline: 'Big-batch zobo for events',
    description:
      'A large dispenser of zobo for weddings, church events and parties. Ask about cups and ice.',
    category: 'party',
    sizes: [
      { id: '5l', label: '5 L', price: 4500, bottles: 10 },
      { id: '10l', label: '10 L', price: 8500, bottles: 20 },
    ],
    flavours: core,
    images: ['/images/concept/dispenser.webp'],
    ingredients: ['See individual flavours'],
    storage: 'Keep chilled. Serve within 48 hours of delivery.',
    subscribable: false,
    tint: '#653717',
  },
]

// Sampler = one of each single flavour, so its "was" price is what those four bottles cost on their own.
const sampler = products.find(p => p.id === 'p-sampler')!
sampler.sizes[0]!.compareAt = products.filter(p => p.category === 'single').reduce((s, p) => s + p.sizes[0]!.price, 0)

/** Old URLs (pre-launch slugs) → current slug. Used by the product page and the Worker for 301s. */
export const LEGACY_SLUG_PREFIX = 'sample-'

export const categoryLabels: Record<Product['category'], string> = {
  single: 'Single bottles',
  bundle: 'Bundles',
  party: 'Party packs',
}
