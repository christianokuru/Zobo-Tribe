interface PageSeo {
  title: string
  description: string
  image?: string
  type?: 'website' | 'article'
}

/** Per-page SEO + Open Graph + Twitter card + canonical in one call. */
export function usePageSeo(seo: PageSeo | (() => PageSeo)) {
  const config = useRuntimeConfig()
  const route = useRoute()
  const get = () => (typeof seo === 'function' ? seo() : seo)
  const abs = (p: string) => new URL(p, config.public.siteUrl).toString()

  useSeoMeta({
    title: () => get().title,
    description: () => get().description,
    ogTitle: () => `${get().title} · ${config.public.siteName}`,
    ogDescription: () => get().description,
    ogImage: () => abs(get().image ?? '/og-image.png'),
    ogUrl: () => abs(route.path),
    ogType: () => get().type ?? 'website',
    ogSiteName: config.public.siteName,
    ogLocale: 'en_CA',
    twitterCard: 'summary_large_image',
  })
  useHead({ link: [{ rel: 'canonical', href: () => abs(route.path) }] })
}
