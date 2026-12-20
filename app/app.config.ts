/**
 * Design tokens → Nuxt UI semantic colours (UI v2 "Studio bento").
 * Palettes live in assets/css/main.css (@theme).
 */
export default defineAppConfig({
  ui: {
    colors: {
      primary: 'hibiscus',
      secondary: 'hibiscus',
      neutral: 'neutral',
    },
    button: {
      slots: { base: 'font-medium rounded-full tracking-[-0.01em]' },
      defaultVariants: { size: 'lg' },
    },
    badge: { slots: { base: 'rounded-full font-semibold' } },
    input: { slots: { root: 'w-full', base: 'rounded-xl' } },
    textarea: { slots: { root: 'w-full', base: 'rounded-xl' } },
    select: { slots: { base: 'w-full rounded-xl' } },
    slideover: { slots: { content: 'bg-white' } },
  },
})
