/**
 * Pure pricing rules (no Vue/Pinia) so the real store can reuse them on the
 * server to re-validate totals. All amounts in CAD cents.
 * TODO(client): confirm discount levels, delivery fees and thresholds.
 */
import type { CartLine, Fulfilment } from '~/types'

export const PRICING = {
  subscribeDiscount: 0.1, // 10% off subscription lines
  mixBundleThreshold: 6, // single bottles needed to unlock the mix deal
  mixBundleDiscount: 0.1, // 10% off one-time single bottles
  deliveryFee: 699,
  freeDeliveryThreshold: 6000,
  gstRate: 0.05, // Alberta: GST only
} as const

export interface CartTotals {
  subtotal: number
  subscribeDiscount: number
  bundleDiscount: number
  delivery: number
  gst: number
  total: number
  singleBottles: number
  bottlesToBundle: number
  bundleUnlocked: boolean
  amountToFreeDelivery: number
}

export const lineTotal = (l: CartLine) => l.unitPrice * l.qty

export function computeTotals(lines: CartLine[], fulfilment: Fulfilment): CartTotals {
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
  const delivery = fulfilment === 'delivery' && lines.length && !freeDelivery ? PRICING.deliveryFee : 0
  const gst = Math.round((afterDiscounts + delivery) * PRICING.gstRate)

  return {
    subtotal,
    subscribeDiscount,
    bundleDiscount,
    delivery,
    gst,
    total: afterDiscounts + delivery + gst,
    singleBottles,
    bottlesToBundle: Math.max(0, PRICING.mixBundleThreshold - singleBottles),
    bundleUnlocked,
    amountToFreeDelivery: Math.max(0, PRICING.freeDeliveryThreshold - afterDiscounts),
  }
}
