export type ProductCategory = 'single' | 'bundle' | 'party'
export type PurchaseType = 'once' | 'subscribe'
export type SubscriptionFrequency = 1 | 2 | 4 // weeks
export type Fulfilment = 'delivery' | 'pickup'

export interface ProductSize {
  id: string
  label: string
  /** Price in CAD cents for this size. */
  price: number
  /** Optional "was" price in CAD cents (bundles). */
  compareAt?: number
  /** Number of bottles this option contains (used for bundle maths). */
  bottles: number
}

export interface ProductFlavour {
  id: string
  label: string
}

export interface Product {
  id: string
  slug: string
  name: string
  tagline: string
  description: string
  category: ProductCategory
  sizes: ProductSize[]
  flavours: ProductFlavour[]
  /** Paths under /public. TODO(client): replace with real photography. */
  images: string[]
  ingredients: string[]
  storage: string
  subscribable: boolean
  bestSeller?: boolean
  badge?: string
  /** Hex used for subtle UI accents on cards. */
  tint: string
}

export interface CartLine {
  key: string
  productId: string
  slug: string
  name: string
  image: string
  category: ProductCategory
  sizeId: string
  sizeLabel: string
  flavourId: string
  flavourLabel: string
  /** Unit price in CAD cents before subscription discount. */
  unitPrice: number
  bottles: number
  qty: number
  purchase: PurchaseType
  frequency?: SubscriptionFrequency
}

export interface DeliverySlot {
  date: string // ISO yyyy-mm-dd
  window: string
}

export interface DemoOrder {
  number: string
  placedAt: string
  email: string
  name: string
  fulfilment: Fulfilment
  slot: DeliverySlot | null
  total: number
  itemCount: number
}
