const MIN_DURATION = 700
const MAX_DURATION = 1400

const easeInOut = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)

let stop = () => {}

/* Glides to a section: a gentle start and finish, and a little longer for sections further away. */
export function scrollToSection(event, id) {
  const target = document.getElementById(id)
  if (!target) return
  event.preventDefault()
  history.replaceState(null, '', `#${id}`)
  stop()

  /* Measured on every frame, in case the page changes height on the way. */
  const destination = () =>
    Math.min(window.scrollY + target.getBoundingClientRect().top, document.documentElement.scrollHeight - window.innerHeight)

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.scrollTo(0, destination())
    return
  }

  const start = window.scrollY
  const screens = Math.abs(destination() - start) / window.innerHeight
  const duration = Math.min(MIN_DURATION + screens * 80, MAX_DURATION)
  const began = performance.now()
  let frame

  /* The visitor stays in control: scrolling, touching or pressing a key ends the glide. */
  const interruptions = new AbortController()
  stop = () => {
    cancelAnimationFrame(frame)
    interruptions.abort()
  }
  for (const type of ['wheel', 'touchstart', 'keydown']) {
    window.addEventListener(type, stop, { passive: true, signal: interruptions.signal })
  }

  const step = (now) => {
    const t = Math.min(Math.max(now - began, 0) / duration, 1)
    window.scrollTo(0, start + (destination() - start) * easeInOut(t))
    if (t < 1) frame = requestAnimationFrame(step)
    else stop()
  }
  frame = requestAnimationFrame(step)
}
