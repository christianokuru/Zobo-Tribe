/**
 * Pure pricing rules (no Vue/Pinia) so the real store can reuse them on the
 * server to re-validate totals. All amounts in CAD cents.
 * TODO(client): confirm discount levels, delivery fees and thresholds.
 */
import type { CartLine, Fulfilment, Product, ProductSize } from '~/types'

export const PRICING = {
  subscribeDiscount: 0.1, // 10% off subscription lines
  mixBundleThreshold: 6, // single bottles needed to unlock the mix deal
  mixBundleDiscount: 0.1, // 10% off one-time single bottles
  deliveryFee: 699,
  freeDeliveryThreshold: 6000,
  gstRate: 0.05, // Alberta: GST only
} as const

/** Whole-percent saving of a size vs its "was" price (0 if none). */
export const savingPct = (s: Pick<ProductSize, 'price' | 'compareAt'>) =>
  s.compareAt && s.compareAt > s.price ? Math.round((1 - s.price / s.compareAt) * 100) : 0

/** Best saving across a catalogue, e.g. for "Save up to 29% on bundles". */
export const maxSavingPct = (list: Product[]) => Math.max(0, ...list.flatMap(p => p.sizes.map(savingPct)))

/** Badge shown on cards / product stage: a real computed saving beats a text badge. */
export function productBadge(p: Product) {
  const pct = savingPct(p.sizes[0]!)
  return pct ? `Save ${pct}%` : p.badge
}

/** Whole-number percent for labels, e.g. 0.1 → 10. */
export const pct = (rate: number) => Math.round(rate * 100)

export interface CartTotals {
  subtotal: number
  subscribeDiscount: number
  bundleDiscount: number
  delivery: number
  /** Delivery chosen but no postal code yet: fee not added, shown as "calculated at checkout". */
  deliveryPending: boolean
  gst: number
  total: number
  singleBottles: number
  bottlesToBundle: number
  bundleUnlocked: boolean
  amountToFreeDelivery: number
}

export const lineTotal = (l: CartLine) => l.unitPrice * l.qty

/**
 * Single source of truth for every total on the site (drawer, cart page, checkout).
 * `deliveryQuoted`: we know where it's going (postal code entered), so the fee can be added.
 */
export function computeTotals(lines: CartLine[], fulfilment: Fulfilment, deliveryQuoted = true): CartTotals {
  const subtotal = lines.reduce((s, l) => s + lineTotal(l), 0)

  const subscribeDiscount = Math.round(
    lines.filter(l => l.purchase === 'subscribe').reduce((s, l) => s + lineTotal(l), 0) * PRICING.subscribeDiscount,
  )

  const singles = lines.filter(l => l.category === 'single')
  const singleBottles = singles.reduce((s, l) => s + l.bottles * l.qty, 0)
  const bundleUnlocked = singleBottles >= PRICING.mixBundleThreshold
  // Mix deal applies to one-time single bottles only (no stacking with subscribe).
  const bundleDiscount = bundleUnlocked
    ? Math.round(singles.filter(l => l.purchase === 'once').reduce((s, l) => s + lineTotal(l), 0) * PRICING.mixBundleDiscount)
    : 0

  const afterDiscounts = subtotal - subscribeDiscount - bundleDiscount
  const freeDelivery = afterDiscounts >= PRICING.freeDeliveryThreshold
  const feeDue = fulfilment === 'delivery' && lines.length > 0 && !freeDelivery
  const deliveryPending = feeDue && !deliveryQuoted
  const delivery = feeDue && deliveryQuoted ? PRICING.deliveryFee : 0
  const gst = Math.round((afterDiscounts + delivery) * PRICING.gstRate)

  return {
    subtotal,
    subscribeDiscount,
    bundleDiscount,
    delivery,
    deliveryPending,
    gst,
    total: afterDiscounts + delivery + gst,
    singleBottles,
    bottlesToBundle: Math.max(0, PRICING.mixBundleThreshold - singleBottles),
    bundleUnlocked,
    amountToFreeDelivery: Math.max(0, PRICING.freeDeliveryThreshold - afterDiscounts),
  }
}
