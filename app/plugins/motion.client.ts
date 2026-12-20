/**
 * Motion: Lenis (smooth wheel scrolling) + AOS (scroll reveals).
 *
 * Performance rules:
 * - Loaded as separate chunks only on the first scroll/tap/key (or 3s after load, in idle time),
 *   so page load does zero motion work (no added blocking time, never delays LCP).
 * - Content is only hidden by [data-aos] CSS once `html.aos-ready` is set, so SSR HTML is
 *   fully visible without JS and the hero/LCP never waits on an animation.
 * - Touch devices keep native momentum scrolling (Lenis only smooths wheel/trackpad).
 * - prefers-reduced-motion: neither library loads.
 */
import type Lenis from 'lenis'

export default defineNuxtPlugin((nuxtApp) => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  let lenis: Lenis | undefined
  let refresh = () => {}
  const REVEAL_EARLY = 120

  const idle = (cb: () => void) =>
    'requestIdleCallback' in window ? window.requestIdleCallback(cb, { timeout: 1000 }) : setTimeout(cb, 0)

  const events = ['wheel', 'touchstart', 'pointerdown', 'keydown', 'scroll'] as const
  let started = false
  const start = () => {
    if (started) return
    started = true
    events.forEach(e => window.removeEventListener(e, start))
    void boot()
  }
  onNuxtReady(() => {
    events.forEach(e => window.addEventListener(e, start, { passive: true, once: true }))
    setTimeout(() => idle(start), 3000)
  })

  async function boot() {
    const [{ default: LenisCtor }, { default: AOS }] = await Promise.all([import('lenis'), import('aos')])

    lenis = new LenisCtor({
      autoRaf: true,
      lerp: 0.12,
      // Let drawers, menus and horizontal rows scroll natively.
      prevent: node => !!node.closest('[role="dialog"], [data-lenis-prevent], .overflow-x-auto'),
    })

    // Pause smooth scrolling while a modal/drawer locks the page.
    new MutationObserver(() => {
      const locked = getComputedStyle(document.body).overflow === 'hidden'
      if (locked) lenis?.stop()
      else lenis?.start()
    }).observe(document.body, { attributes: true, attributeFilter: ['style', 'class'] })

    // Anything on (or just below) the screen counts as revealed, so nothing blinks when motion switches on.
    const reveal = () => document.querySelectorAll<HTMLElement>('[data-aos]').forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight + REVEAL_EARLY) el.classList.add('aos-animate')
    })
    reveal()
    document.documentElement.classList.add('aos-ready')
    // Negative offset = start ~120px before the element enters the viewport; short, once-only.
    AOS.init({ once: true, duration: 350, easing: 'ease-out-cubic', offset: -REVEAL_EARLY, throttleDelay: 50, anchorPlacement: 'top-bottom' })
    // Lenis drives the native window scroll, so AOS's scroll listener fires every Lenis frame;
    // refresh once Lenis has taken over so positions match its layout.
    requestAnimationFrame(() => AOS.refresh())
    refresh = () => { reveal(); AOS.refreshHard() }
  }

  // New page: jump to top instantly (no smooth scroll across routes) and pick up new [data-aos] nodes.
  nuxtApp.hook('page:finish', () => {
    lenis?.scrollTo(0, { immediate: true, force: true })
    requestAnimationFrame(() => refresh())
  })
})
