import type { DeliverySlot, Fulfilment } from '~/types'

/** DEMO schedule. TODO(client): real delivery days, cut-off times & capacity. */
const WINDOWS: Record<Fulfilment, string[]> = {
  delivery: ['10:00 – 13:00', '13:00 – 16:00', '17:00 – 20:00'],
  pickup: ['11:00 – 14:00', '15:00 – 18:00'],
}

export function useDeliverySlots(days = 6) {
  const dates = computed(() => {
    const out: { iso: string, day: string, date: string }[] = []
    const d = new Date()
    d.setDate(d.getDate() + 1) // next-day earliest
    while (out.length < days) {
      if (d.getDay() !== 0) { // no Sunday slots (demo)
        out.push({
          iso: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`,
          day: d.toLocaleDateString('en-CA', { weekday: 'short' }),
          date: d.toLocaleDateString('en-CA', { month: 'short', day: 'numeric' }),
        })
      }
      d.setDate(d.getDate() + 1)
    }
    return out
  })

  const windowsFor = (f: Fulfilment) => WINDOWS[f]

  const formatSlot = (s: DeliverySlot) =>
    `${new Date(`${s.date}T12:00:00`).toLocaleDateString('en-CA', { weekday: 'long', month: 'long', day: 'numeric' })}, ${s.window}`

  return { dates, windowsFor, formatSlot }
}
