import type { DeliverySlot, Fulfilment } from '~/types'

/**
 * DEMO schedule. TODO(client): real delivery days, cut-off times & capacity.
 * All dates/times are Edmonton wall-clock time, whatever the visitor's device time zone.
 */
export const BUSINESS_TZ = 'America/Edmonton'

/** Closed days (MM-DD), every year. */
const CLOSED: Record<string, string> = { '12-25': 'Christmas', '12-26': 'Boxing Day', '01-01': 'New Year’s Day' }
const NO_SLOTS_WEEKDAY = 0 // Sunday

/** Windows as [startHour, endHour) in 24 h Edmonton time. */
const WINDOWS: Record<Fulfilment, [number, number][]> = {
  delivery: [[10, 13], [13, 16], [17, 20]],
  pickup: [[11, 14], [15, 18]],
}

const pad = (n: number) => String(n).padStart(2, '0')

/** Edmonton calendar parts for an instant. */
function zonedParts(d: Date) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', { timeZone: BUSINESS_TZ, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })
      .formatToParts(d).map(x => [x.type, x.value]),
  )
  return { y: +p.year!, m: +p.month!, d: +p.day!, h: +p.hour!, min: +p.minute! }
}

/** The real instant of an Edmonton wall-clock time (handles MST/MDT). */
export function edmontonTime(iso: string, hour: number) {
  const guess = new Date(`${iso}T${pad(hour)}:00:00Z`)
  const p = zonedParts(guess)
  const offsetMs = Date.UTC(p.y, p.m - 1, p.d, p.h, p.min) - guess.getTime()
  return new Date(guess.getTime() - offsetMs)
}

const timeFmt = new Intl.DateTimeFormat('en-US', { timeZone: BUSINESS_TZ, hour: 'numeric', minute: '2-digit', hour12: true }) // 2:00 PM
const dayFmt = new Intl.DateTimeFormat('en-CA', { timeZone: BUSINESS_TZ, weekday: 'short' })
const dateFmt = new Intl.DateTimeFormat('en-CA', { timeZone: BUSINESS_TZ, month: 'short', day: 'numeric' })
const longFmt = new Intl.DateTimeFormat('en-CA', { timeZone: BUSINESS_TZ, weekday: 'long', month: 'long', day: 'numeric' })

export interface SlotDate { iso: string, day: string, date: string, closed?: string }
export interface SlotWindow { label: string, disabled: boolean }

export function useDeliverySlots(days = 6) {
  const now = ref(new Date())

  /** Next `days` open days from tomorrow (Edmonton), plus closed holidays shown as unavailable. */
  const dates = computed(() => {
    const out: SlotDate[] = []
    const t = zonedParts(now.value)
    const cursor = new Date(Date.UTC(t.y, t.m - 1, t.d + 1)) // next-day earliest
    let open = 0
    while (open < days) {
      const iso = cursor.toISOString().slice(0, 10)
      const noon = edmontonTime(iso, 12)
      const closed = CLOSED[iso.slice(5)]
      if (cursor.getUTCDay() !== NO_SLOTS_WEEKDAY) {
        out.push({ iso, day: dayFmt.format(noon), date: dateFmt.format(noon), closed })
        if (!closed) open++
      }
      cursor.setUTCDate(cursor.getUTCDate() + 1)
    }
    return out
  })

  /** Windows for a date; any window that has already started is disabled. */
  function windowsFor(f: Fulfilment, iso?: string): SlotWindow[] {
    return WINDOWS[f].map(([s, e]) => {
      const start = iso ? edmontonTime(iso, s) : edmontonTime('2000-01-03', s)
      const end = iso ? edmontonTime(iso, e) : edmontonTime('2000-01-03', e)
      return { label: `${timeFmt.format(start)} – ${timeFmt.format(end)}`, disabled: !!iso && start <= now.value }
    })
  }

  const isOpenDate = (iso: string) => dates.value.some(d => d.iso === iso && !d.closed)

  const formatSlot = (s: DeliverySlot) => `${longFmt.format(edmontonTime(s.date, 12))}, ${s.window}`

  return { dates, windowsFor, isOpenDate, formatSlot, now }
}
