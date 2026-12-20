import { categoryLabels, products } from '~/data/products'
import type { Product, ProductCategory } from '~/types'

export type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'name'

export const fromPrice = (p: Product) => Math.min(...p.sizes.map(s => s.price))

export function useProducts() {
  const getBySlug = (slug: string) => products.find(p => p.slug === slug)

  const bestSellers = computed(() => products.filter(p => p.bestSeller).slice(0, 4))

  function related(product: Product, limit = 4) {
    const same = products.filter(p => p.id !== product.id && p.category === product.category)
    const others = products.filter(p => p.id !== product.id && p.category !== product.category)
    return [...same, ...others].slice(0, limit)
  }

  function query(category: ProductCategory | 'all', sort: SortKey) {
    const list = category === 'all' ? [...products] : products.filter(p => p.category === category)
    switch (sort) {
      case 'price-asc': return list.sort((a, b) => fromPrice(a) - fromPrice(b))
      case 'price-desc': return list.sort((a, b) => fromPrice(b) - fromPrice(a))
      case 'name': return list.sort((a, b) => a.name.localeCompare(b.name))
      default: return list.sort((a, b) => Number(!!b.bestSeller) - Number(!!a.bestSeller))
    }
  }

  return { products, categoryLabels, getBySlug, bestSellers, related, query }
}
