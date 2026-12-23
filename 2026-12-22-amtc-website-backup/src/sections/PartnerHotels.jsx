import Button from '../components/Button.jsx'
import background from '../assets/images/bg-hotels.webp'
import pin from '../assets/hotels/pin.webp'
import { hotels } from '../data/content.js'

/* Figma pixels to CSS, using the shared spacing unit. */
const unit = (n) => `calc(var(--spacing) * ${n})`
const BOARD_TOP = 421

export default function PartnerHotels() {
  return (
    <section className="relative pt-115">
      <img src={background} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
      <div className="relative mx-auto w-1440">
        <div className="mx-auto flex w-[712px] translate-x-[0.5px] flex-col items-center text-center">
          <h2 className="w-712 font-display text-h2 font-medium text-neutral-900">Medical tourism succeeds when every part of the journey works together.</h2>
          <p className="mt-[16px] w-[660px] self-start text-body-xl text-neutral-700">
            If you run a hospital, a hotel or a travel business, tell us what you offer. We will talk about where it fits.
          </p>
          <div className="mt-[24px] flex">
            <Button target="enquiry">Become a partner</Button>
          </div>
        </div>

        <ul className="relative mt-65 h-506" aria-label="Partner hotels">
          {hotels.map(({ name, src, x, y, w, h }) => (
            <li key={name} className="absolute" style={{ left: unit(x), top: unit(y - BOARD_TOP), width: unit(w), height: unit(h) }}>
              <img src={src} alt={name} loading="lazy" className="size-full" />
            </li>
          ))}
          {hotels.map(({ name, pin: [x, y] }) => (
            <li key={name} aria-hidden className="absolute size-49" style={{ left: unit(x), top: unit(y - BOARD_TOP) }}>
              <img src={pin} alt="" className="size-full" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
