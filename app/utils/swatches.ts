/** Flavour → swatch colour for the little dots on product cards. TODO(client): match real labels. */
const SWATCHES: Record<string, string> = {
  'classic': '#8b1c3e',
  'low-sugar': '#e26f8b',
  'ginger': '#d4941a',
  'ginger-low': '#eec756',
  'pineapple': '#f2c94c',
  'pineapple-mint': '#7fb88a',
  'mint-lime': '#3f7a52',
  'mixed': '#b5284f',
  'one-of-each': '#b5284f',
}
export const flavourSwatch = (id: string) => SWATCHES[id] ?? '#86868b'
