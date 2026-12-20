/**
 * DEMO CATALOGUE — every name, price, description and image here is a
 * placeholder for the mockup.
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

const STORAGE_FRESH = 'Keep refrigerated (0–4 °C). Shake well before serving. Best enjoyed within 7 days of opening. (Placeholder — confirm shelf life with client.)'

export const products: Product[] = [
  {
    id: 'p-classic',
    slug: 'sample-classic-zobo',
    name: 'Sample Classic Zobo',
    tagline: 'Our placeholder flagship blend',
    description:
      'Placeholder description. Deep-red hibiscus steeped slowly and lightly sweetened, with a whisper of ginger. Replace with the owner’s own words about their signature recipe.',
    category: 'single',
    sizes: [
      { id: '500ml', label: '500 ml', price: 650, bottles: 1 },
      { id: '1l', label: '1 L', price: 1100, bottles: 2 },
    ],
    flavours: [{ id: 'classic', label: 'Classic Hibiscus' }, { id: 'low-sugar', label: 'Low sugar' }],
    images: ['/images/products/classic-1.png', '/images/products/classic-2.png', '/images/products/classic-3.png'],
    ingredients: ['Water', 'Dried hibiscus (zobo) petals', 'Cane sugar', 'Fresh ginger', 'Cloves'],
    storage: STORAGE_FRESH,
    subscribable: true,
    bestSeller: true,
    badge: 'Best seller',
    tint: '#8b1c3e',
  },
  {
    id: 'p-ginger',
    slug: 'sample-ginger-kick',
    name: 'Sample Ginger Kick',
    tagline: 'Placeholder — extra fresh ginger heat',
    description:
      'Placeholder description. Hibiscus with a bold, warming ginger finish. Replace with real tasting notes.',
    category: 'single',
    sizes: [
      { id: '500ml', label: '500 ml', price: 700, bottles: 1 },
      { id: '1l', label: '1 L', price: 1200, bottles: 2 },
    ],
    flavours: [{ id: 'ginger', label: 'Ginger Kick' }, { id: 'ginger-low', label: 'Ginger, low sugar' }],
    images: ['/images/products/ginger-1.png', '/images/products/ginger-2.png'],
    ingredients: ['Water', 'Dried hibiscus (zobo) petals', 'Fresh ginger', 'Cane sugar', 'Lemon'],
    storage: STORAGE_FRESH,
    subscribable: true,
    bestSeller: true,
    tint: '#b77213',
  },
  {
    id: 'p-pineapple',
    slug: 'sample-pineapple-zobo',
    name: 'Sample Pineapple Zobo',
    tagline: 'Placeholder — tropical and bright',
    description:
      'Placeholder description. Hibiscus infused with pineapple for a softer, fruitier sip. Replace with real copy.',
    category: 'single',
    sizes: [
      { id: '500ml', label: '500 ml', price: 700, bottles: 1 },
      { id: '1l', label: '1 L', price: 1200, bottles: 2 },
    ],
    flavours: [{ id: 'pineapple', label: 'Pineapple' }, { id: 'pineapple-mint', label: 'Pineapple & mint' }],
    images: ['/images/products/pineapple-1.png', '/images/products/pineapple-2.png'],
    ingredients: ['Water', 'Dried hibiscus (zobo) petals', 'Pineapple', 'Cane sugar', 'Cloves'],
    storage: STORAGE_FRESH,
    subscribable: true,
    bestSeller: true,
    tint: '#d4941a',
  },
  {
    id: 'p-mint',
    slug: 'sample-mint-lime-cooler',
    name: 'Sample Mint & Lime Cooler',
    tagline: 'Placeholder — light summer serve',
    description: 'Placeholder description. A lighter hibiscus with mint and lime. Replace with real copy.',
    category: 'single',
    sizes: [
      { id: '500ml', label: '500 ml', price: 700, bottles: 1 },
      { id: '1l', label: '1 L', price: 1200, bottles: 2 },
    ],
    flavours: [{ id: 'mint-lime', label: 'Mint & lime' }],
    images: ['/images/products/mint-1.png', '/images/products/mint-2.png'],
    ingredients: ['Water', 'Dried hibiscus (zobo) petals', 'Mint', 'Lime', 'Cane sugar'],
    storage: STORAGE_FRESH,
    subscribable: true,
    tint: '#3f7a52',
  },
  {
    id: 'p-starter-6',
    slug: 'sample-starter-6-pack',
    name: 'Sample Starter 6-Pack',
    tagline: 'Placeholder bundle — mix your favourites',
    description:
      'Placeholder description. Six 500 ml bottles in your choice of flavours. Perfect for the fridge at home.',
    category: 'bundle',
    sizes: [{ id: '6x500', label: '6 × 500 ml', price: 3600, compareAt: 4200, bottles: 6 }],
    flavours: mixed,
    images: ['/images/products/bundle6-1.png', '/images/products/bundle6-2.png'],
    ingredients: ['See individual flavours'],
    storage: STORAGE_FRESH,
    subscribable: true,
    bestSeller: true,
    badge: 'Save $6',
    tint: '#8b1c3e',
  },
  {
    id: 'p-family-12',
    slug: 'sample-family-12-pack',
    name: 'Sample Family 12-Pack',
    tagline: 'Placeholder bundle — best value for households',
    description: 'Placeholder description. Twelve 500 ml bottles, mixed or single flavour.',
    category: 'bundle',
    sizes: [{ id: '12x500', label: '12 × 500 ml', price: 6600, compareAt: 8400, bottles: 12 }],
    flavours: mixed,
    images: ['/images/products/bundle12-1.png', '/images/products/bundle12-2.png'],
    ingredients: ['See individual flavours'],
    storage: STORAGE_FRESH,
    subscribable: true,
    badge: 'Save $18',
    tint: '#6e1833',
  },
  {
    id: 'p-sampler',
    slug: 'sample-tasting-sampler',
    name: 'Sample Tasting Sampler',
    tagline: 'Placeholder bundle — try every flavour',
    description: 'Placeholder description. One 500 ml bottle of each core flavour. A great first order or gift.',
    category: 'bundle',
    sizes: [{ id: '4x500', label: '4 × 500 ml', price: 2500, compareAt: 2750, bottles: 4 }],
    flavours: [{ id: 'one-of-each', label: 'One of each' }],
    images: ['/images/products/sampler-1.png', '/images/products/sampler-2.png'],
    ingredients: ['See individual flavours'],
    storage: STORAGE_FRESH,
    subscribable: false,
    tint: '#b5284f',
  },
  {
    id: 'p-party-24',
    slug: 'sample-party-pack-24',
    name: 'Sample Party Pack (24)',
    tagline: 'Placeholder — birthdays, owambe, game nights',
    description:
      'Placeholder description. Twenty-four chilled 500 ml bottles for gatherings. Mix flavours as you like.',
    category: 'party',
    sizes: [{ id: '24x500', label: '24 × 500 ml', price: 12000, compareAt: 16800, bottles: 24 }],
    flavours: mixed,
    images: ['/images/products/party24-1.png', '/images/products/party24-2.png'],
    ingredients: ['See individual flavours'],
    storage: STORAGE_FRESH,
    subscribable: false,
    badge: 'Party favourite',
    tint: '#9a1d43',
  },
  {
    id: 'p-dispenser',
    slug: 'sample-event-dispenser',
    name: 'Sample Event Dispenser',
    tagline: 'Placeholder — big-batch zobo for events',
    description:
      'Placeholder description. A large dispenser of zobo for weddings, church events and parties. Ask about cups and ice.',
    category: 'party',
    sizes: [
      { id: '5l', label: '5 L', price: 4500, bottles: 10 },
      { id: '10l', label: '10 L', price: 8500, bottles: 20 },
    ],
    flavours: core,
    images: ['/images/products/dispenser-1.png', '/images/products/dispenser-2.png'],
    ingredients: ['See individual flavours'],
    storage: 'Keep chilled. Serve within 48 hours of delivery. (Placeholder — confirm with client.)',
    subscribable: false,
    tint: '#653717',
  },
]

export const categoryLabels: Record<Product['category'], string> = {
  single: 'Single bottles',
  bundle: 'Bundles',
  party: 'Party packs',
}
