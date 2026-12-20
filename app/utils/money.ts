const cad = new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' })

/** Format CAD cents → "$12.50". */
export function formatCAD(cents: number): string {
  return cad.format(Math.round(cents) / 100)
}
