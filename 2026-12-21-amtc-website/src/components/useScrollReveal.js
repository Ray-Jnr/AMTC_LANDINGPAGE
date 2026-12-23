import { useEffect } from 'react'

const STAGGER = 80 /* ms between neighbours that appear together */
const MAX_STEPS = 4

/*
 * Reveals every element marked data-reveal, once, as it scrolls into view.
 * The look (fade, distance, speed) is in index.css under "Scroll animation".
 */
export function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const steps = new Map()
        for (const { isIntersecting, boundingClientRect, target } of entries) {
          if (!isIntersecting) continue
          observer.unobserve(target)

          const isAbove = boundingClientRect.bottom < 0
          const step = isAbove ? 0 : (steps.get(target.parentElement) ?? 0)
          steps.set(target.parentElement, step + 1)
          target.style.setProperty('--reveal-delay', `${Math.min(step, MAX_STEPS) * STAGGER}ms`)
          target.dataset.reveal = 'shown'
        }
      },
      /* Starts a little above the bottom edge. The tall top margin also catches anything a menu link jumps past. */
      { rootMargin: '100000px 0px -10% 0px' },
    )
    document.querySelectorAll('[data-reveal=""]').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])
}
