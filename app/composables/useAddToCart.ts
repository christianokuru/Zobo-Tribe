import type { AddToCartInput } from '~/stores/cart'

/** Add to cart + toast feedback, shared by cards and product page. */
export function useAddToCart() {
  const cart = useCartStore()
  const toast = useToast()

  return (input: AddToCartInput) => {
    const line = cart.add(input)
    toast.add({
      title: 'Added to cart',
      description: `${input.qty ?? 1} × ${line.name} (${line.sizeLabel}${line.purchase === 'subscribe' ? `, every ${line.frequency} wk` : ''})`,
      icon: 'i-lucide-circle-check',
      color: 'primary', // wine, same as the "Shop drinks" button
      actions: [{ label: 'View cart', color: 'primary', variant: 'solid', size: 'sm', onClick: () => { cart.drawerOpen = true } }],
    })
  }
}
