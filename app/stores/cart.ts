import { defineStore } from 'pinia'
import { products } from '~/data/products'
import type { CartLine, Fulfilment, Product, PurchaseType, SubscriptionFrequency } from '~/types'

export interface AddToCartInput {
  product: Product
  sizeId?: string
  flavourId?: string
  qty?: number
  purchase?: PurchaseType
  frequency?: SubscriptionFrequency
}

const MAX_QTY = 50

export const useCartStore = defineStore('cart', () => {
  const lines = ref<CartLine[]>([])
  const fulfilment = ref<Fulfilment>('delivery')
  const postalCode = ref('')
  const drawerOpen = ref(false)

  const count = computed(() => lines.value.reduce((s, l) => s + l.qty, 0))
  // Delivery fee is only added once we know where it's going (postal code checked or entered at checkout).
  const totals = computed(() => computeTotals(lines.value, fulfilment.value, !!postalCode.value))
  const hasSubscription = computed(() => lines.value.some(l => l.purchase === 'subscribe'))

  function add({ product, sizeId, flavourId, qty = 1, purchase = 'once', frequency }: AddToCartInput) {
    const size = product.sizes.find(s => s.id === sizeId) ?? product.sizes[0]!
    const flavour = product.flavours.find(f => f.id === flavourId) ?? product.flavours[0]!
    const freq = purchase === 'subscribe' ? (frequency ?? 2) : undefined
    const key = [product.id, size.id, flavour.id, purchase, freq ?? ''].join('|')

    const existing = lines.value.find(l => l.key === key)
    if (existing) {
      existing.qty = Math.min(MAX_QTY, existing.qty + qty)
      return existing
    }
    const line: CartLine = {
      key,
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0]!,
      category: product.category,
      sizeId: size.id,
      sizeLabel: size.label,
      flavourId: flavour.id,
      flavourLabel: flavour.label,
      unitPrice: size.price,
      bottles: size.bottles,
      qty: Math.min(MAX_QTY, Math.max(1, qty)),
      purchase,
      frequency: freq,
    }
    lines.value.push(line)
    return line
  }

  function setQty(key: string, qty: number) {
    const line = lines.value.find(l => l.key === key)
    if (!line) return
    if (qty <= 0) return remove(key)
    line.qty = Math.min(MAX_QTY, Math.floor(qty))
  }

  function remove(key: string) {
    lines.value = lines.value.filter(l => l.key !== key)
  }

  function clear() {
    lines.value = []
  }

  return { lines, fulfilment, postalCode, drawerOpen, count, totals, hasSubscription, add, setQty, remove, clear }
}, {
  persist: {
    pick: ['lines', 'fulfilment', 'postalCode'],
    // Saved carts keep a copy of name/slug/image: refresh them from the catalogue and drop
    // products that no longer exist (e.g. after the "Sample …" names and slugs were retired).
    afterHydrate: ({ store }) => {
      store.lines = (store.lines as CartLine[]).flatMap((l) => {
        const p = products.find(x => x.id === l.productId)
        return p ? [{ ...l, name: p.name, slug: p.slug, image: p.images[0]! }] : []
      })
    },
  },
})
