import { useEffect, useRef } from 'react'

/* Screens that need the full-size file: high-resolution ones, and very wide ones where the page is enlarged. */
const SHARP_SCREENS = '(min-resolution: 1.2dppx), (min-width: 2000px)'

/*
 * Silent looping clip. Loads and plays only while it is near the screen.
 * fitted: the clip has two files, name-1x (the exact size it is shown at) and name-2x (1080px).
 * Browsers shrink video roughly, which breaks up small text, so clips of app screens need both.
 */
export default function LoopVideo({ name, label, fitted, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const video = ref.current
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {})
        else video.pause()
      },
      { rootMargin: '200px' },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  const base = `${import.meta.env.BASE_URL}videos/${name}`
  return (
    <video
      ref={ref}
      src={fitted ? undefined : `${base}.mp4`}
      poster={`${base}.jpg`}
      aria-label={label}
      className={`max-w-none object-cover ${className}`}
      muted
      loop
      playsInline
      preload="none"
    >
      {fitted && <source src={`${base}-2x.mp4`} media={SHARP_SCREENS} type="video/mp4" />}
      {fitted && <source src={`${base}-1x.mp4`} type="video/mp4" />}
    </video>
  )
}
