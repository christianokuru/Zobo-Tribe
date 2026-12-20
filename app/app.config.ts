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
      defaultVariants: { size: 'lg' }, // compact, Apple-style (inputs stay xl = 16px so iOS doesn't zoom)
    },
    badge: { slots: { base: 'rounded-full font-semibold' } },
    // xl = 16px text: stops iOS Safari zooming on focus (UI-22)
    input: { slots: { root: 'w-full', base: 'rounded-xl' }, defaultVariants: { size: 'xl' } },
    inputNumber: { slots: { base: 'rounded-xl' }, defaultVariants: { size: 'xl' } },
    textarea: { slots: { root: 'w-full', base: 'rounded-xl' }, defaultVariants: { size: 'xl' } },
    select: { slots: { base: 'w-full rounded-xl' }, defaultVariants: { size: 'xl' } },
    slideover: { slots: { content: 'bg-white' } },
    toast: { slots: { description: 'text-xs leading-snug' } },
  },
})
