import { useEffect, useRef } from 'react'

const MAX_ANGLE = 45 /* degrees either way */
const STIFFNESS = 45 /* higher = quicker swing */
const DAMPING = 3.5 /* higher = settles sooner */
const NUDGE = 5 /* how strongly a passing mouse pushes */
const MAX_NUDGE_SPEED = 90 /* degrees per second */

const DEGREES = 180 / Math.PI
const clamp = (value, limit) => Math.min(Math.max(value, -limit), limit)
const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/*
 * Something hanging from a pin. Drag it to turn it left or right, or brush past it with the mouse.
 * Let go and it swings back to where it hung. origin is the pin's position, as a CSS transform-origin.
 */
export default function Pinned({ as: Tag = 'div', origin, className = '', style, children }) {
  const ref = useRef(null)
  const swing = useRef({ angle: 0, speed: 0, grip: null, target: 0, frame: 0, last: 0 }).current

  useEffect(() => () => cancelAnimationFrame(swing.frame), [swing])

  /* The mouse position measured from the pin. */
  const fromPin = (event) => {
    const element = ref.current
    const board = element.offsetParent.getBoundingClientRect()
    const [x, y] = getComputedStyle(element).transformOrigin.split(' ').map(parseFloat)
    return { x: event.clientX - board.left - element.offsetLeft - x, y: event.clientY - board.top - element.offsetTop - y }
  }

  const tick = (now) => {
    const seconds = Math.min((now - swing.last) / 1000, 0.032)
    swing.last = now
    if (swing.grip !== null) {
      /* Held: follow the mouse closely, and remember the speed for when it is let go. */
      const before = swing.angle
      swing.angle += (swing.target - swing.angle) * (1 - Math.exp(-seconds * 22))
      if (seconds > 0) swing.speed = (swing.angle - before) / seconds
    } else {
      swing.speed += (-STIFFNESS * swing.angle - DAMPING * swing.speed) * seconds
      swing.angle = clamp(swing.angle + swing.speed * seconds, MAX_ANGLE)
      if (Math.abs(swing.angle) < 0.03 && Math.abs(swing.speed) < 0.3) {
        swing.angle = swing.speed = swing.frame = 0
        ref.current.style.rotate = ref.current.style.zIndex = ''
        return
      }
    }
    ref.current.style.rotate = `${swing.angle}deg`
    swing.frame = requestAnimationFrame(tick)
  }

  const start = () => {
    if (swing.frame) return
    ref.current.style.zIndex = 1 /* above its neighbours, below the pins */
    swing.last = performance.now()
    swing.frame = requestAnimationFrame(tick)
  }

  const grab = (event) => {
    if (event.button !== 0) return
    const { x, y } = fromPin(event)
    event.currentTarget.setPointerCapture(event.pointerId)
    swing.grip = Math.atan2(y, x) * DEGREES - swing.angle
    swing.target = swing.angle
    start()
  }

  const move = (event) => {
    const { x, y } = fromPin(event)
    const distance = Math.hypot(x, y)

    if (swing.grip !== null) {
      if (distance < 12) return /* too close to the pin to tell the direction */
      const turn = Math.atan2(y, x) * DEGREES - swing.grip
      const nearest = turn - 360 * Math.round((turn - swing.target) / 360)
      swing.target = clamp(nearest, MAX_ANGLE)
      return
    }
    if (event.pointerType !== 'mouse' || prefersStill()) return
    const push = ((x * event.movementY - y * event.movementX) / Math.max(distance, 40) ** 2) * DEGREES
    swing.speed = clamp(swing.speed + push * NUDGE, Math.max(MAX_NUDGE_SPEED, Math.abs(swing.speed)))
    start()
  }

  const release = () => {
    if (swing.grip === null) return
    swing.grip = null
    if (prefersStill()) swing.angle = swing.speed = 0
  }

  return (
    <Tag
      ref={ref}
      onPointerDown={grab}
      onPointerMove={move}
      onPointerUp={release}
      onPointerCancel={release}
      onLostPointerCapture={release}
      onDragStart={(event) => event.preventDefault()}
      className={`cursor-grab touch-pan-y select-none active:cursor-grabbing ${className}`}
      style={{ ...style, transformOrigin: origin }}
    >
      {children}
    </Tag>
  )
}
