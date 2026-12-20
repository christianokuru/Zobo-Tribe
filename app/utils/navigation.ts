import type { RouteLocationNormalizedLoaded } from 'vue-router'

export interface NavItem {
  label: string
  to: string
  icon: string
  match: (r: RouteLocationNormalizedLoaded) => boolean
}

const onShop = (r: RouteLocationNormalizedLoaded, cat?: string) =>
  r.path.startsWith('/shop') && (cat ? r.query.category === cat : !r.query.category)

export const mainNav: NavItem[] = [
  { label: 'Home', to: '/', icon: 'i-lucide-house', match: r => r.path === '/' },
  { label: 'Shop all', to: '/shop', icon: 'i-lucide-zap', match: r => onShop(r) || r.path.startsWith('/products') },
  { label: 'Single bottles', to: '/shop?category=single', icon: 'i-lucide-cup-soda', match: r => onShop(r, 'single') },
  { label: 'Bundles', to: '/shop?category=bundle', icon: 'i-lucide-package', match: r => onShop(r, 'bundle') },
  { label: 'Party packs', to: '/shop?category=party', icon: 'i-lucide-party-popper', match: r => onShop(r, 'party') },
  { label: 'Wholesale & events', to: '/wholesale', icon: 'i-lucide-store', match: r => r.path.startsWith('/wholesale') },
  { label: 'Our story', to: '/about', icon: 'i-lucide-flower-2', match: r => r.path.startsWith('/about') },
  { label: 'Help & FAQ', to: '/contact', icon: 'i-lucide-life-buoy', match: r => r.path.startsWith('/contact') },
]

/**
 * Social profiles. Only entries with a real URL are shown (no dead links).
 * TODO(client): fill in, e.g. { label: 'Instagram', href: 'https://instagram.com/…' }.
 */
export const socialLinks: { label: string, href: string }[] = []
