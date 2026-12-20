/**
 * DEMO delivery zones keyed by postal-code FSA (first 3 characters).
 * TODO(client): replace with the real delivery map & fees.
 */
const ZONES: Record<string, string> = {
  T9E: 'Nisku / Leduc',
  T4X: 'Beaumont',
  T8A: 'Sherwood Park', T8B: 'Sherwood Park', T8H: 'Sherwood Park',
  T8N: 'St. Albert', T8T: 'St. Albert',
  T7X: 'Spruce Grove',
  T8L: 'Fort Saskatchewan',
}
// Edmonton proper: T5A–T5Z and T6A–T6X
const isEdmonton = (fsa: string) => /^T5[A-Z]$|^T6[A-X]$/.test(fsa)

export const DELIVERY_AREAS = ['Edmonton', 'Nisku', 'Leduc', 'Beaumont', 'Sherwood Park', 'St. Albert', 'Spruce Grove', 'Fort Saskatchewan']

const POSTAL_RE = /^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z] ?\d[ABCEGHJ-NPRSTV-Z]\d$/i

export type ZoneResult =
  | { status: 'invalid' }
  | { status: 'in-zone', area: string }
  | { status: 'out-of-zone' }

export function normalizePostal(input: string) {
  const v = input.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6)
  return v.length > 3 ? `${v.slice(0, 3)} ${v.slice(3)}` : v
}

export function checkPostalCode(input: string): ZoneResult {
  const code = normalizePostal(input)
  if (!POSTAL_RE.test(code)) return { status: 'invalid' }
  const fsa = code.slice(0, 3)
  if (isEdmonton(fsa)) return { status: 'in-zone', area: 'Edmonton' }
  const area = ZONES[fsa]
  return area ? { status: 'in-zone', area } : { status: 'out-of-zone' }
}
