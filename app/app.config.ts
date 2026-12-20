/**
 * Design tokens → Nuxt UI semantic colours.
 * Palettes themselves live in assets/css/main.css (@theme).
 */
export default defineAppConfig({
  ui: {
    colors: {
      primary: 'hibiscus',
      secondary: 'gold',
      neutral: 'stone',
    },
    button: {
      slots: { base: 'font-semibold rounded-full' },
      defaultVariants: { size: 'lg' },
    },
    badge: {
      slots: { base: 'rounded-full font-semibold' },
    },
    card: {
      slots: { root: 'rounded-[var(--radius-card)]' },
    },
    input: { slots: { root: 'w-full' } },
    textarea: { slots: { root: 'w-full' } },
    select: { slots: { base: 'w-full' } },
  },
})
