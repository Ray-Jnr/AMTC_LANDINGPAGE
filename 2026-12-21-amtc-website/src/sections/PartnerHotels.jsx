import Button from '../components/Button.jsx'
import Pinned from '../components/Pinned.jsx'
import background from '../assets/images/bg-hotels.webp'
import pin from '../assets/hotels/pin.webp'
import { hotels } from '../data/content.js'

/* Figma pixels to CSS, using the shared spacing unit. */
const unit = (n) => `calc(var(--spacing) * ${n})`
const BOARD_TOP = 421
/* The middle of the red pin, measured from the corner of its image. */
const PIN_CENTRE = [24.5, 23]

/* Order of the logo cards in the mobile design. */
const cardOrder = ['Accra', 'ESP', 'Central', 'Tang', 'Villa', 'Fiesta', 'Till', 'Labadi', 'Lancaster', 'Coconut', 'The Pelican']
const cards = cardOrder.map((start) => hotels.find(({ name }) => name.startsWith(start)))

export default function PartnerHotels() {
  return (
    <section className="relative pt-115 tablet:pt-[4.5rem] compact:pb-[4.5rem] phone:py-[4rem]">
      <img src={background} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
      <div className="relative mx-auto w-1440">
        <div className="mx-auto flex w-[44.5rem] max-w-full translate-x-[0.5px] phone:translate-x-0 flex-col items-center text-center tablet:gutter">
          <h2 data-reveal="" className="w-712 font-display text-h2 font-medium text-neutral-900 tablet:w-auto">Medical tourism succeeds when every part of the journey works together.</h2>
          <p data-reveal="" className="mt-[1rem] w-[41.25rem] max-w-full phone:nudge-px self-start text-body-xl text-neutral-700 laptop:self-center phone:text-neutral-600">
            If you run a hospital, a hotel or a travel business, tell us what you offer. We will talk about where it fits.
          </p>
          <div data-reveal="" className="mt-[1.5rem] flex phone:mt-[2rem] phone:w-full">
            <Button target="enquiry">Become a partner</Button>
          </div>
        </div>

        {/* Pinned board */}
        <ul data-reveal="" className="relative mt-65 h-506 tablet:mt-[2rem] compact:hidden" aria-label="Partner hotels">
          {hotels.map(({ name, src, x, y, w, h, pin: [pinX, pinY] }) => (
            <Pinned
              as="li"
              key={name}
              origin={`${unit(pinX + PIN_CENTRE[0] - x)} ${unit(pinY + PIN_CENTRE[1] - y)}`}
              className="absolute"
              style={{ left: unit(x), top: unit(y - BOARD_TOP), width: unit(w), height: unit(h) }}
            >
              <img src={src} alt={name} loading="lazy" className="size-full" />
            </Pinned>
          ))}
          {hotels.map(({ name, pin: [x, y] }) => (
            <li key={name} aria-hidden className="pointer-events-none absolute z-2 size-49" style={{ left: unit(x), top: unit(y - BOARD_TOP) }}>
              <img src={pin} alt="" className="size-full" />
            </li>
          ))}
        </ul>

        {/* Small tablets: pinned cards, from the mobile design */}
        <ul className="mt-[2.5rem] hidden flex-wrap justify-center gap-x-[0.75rem] gap-y-[1.25rem] gutter compact:flex phone:mt-[2rem]" aria-label="Partner hotels">
          {cards.map(({ name, card, src }) => (
            <li data-reveal="" key={name} className="relative w-[calc((100%-2.25rem)/4)] min-w-[6.75rem] phone:w-[calc((100%-1.625rem)/3)] phone:min-w-0 pt-[0.75rem]">
              <Pinned origin="50% 0" className="relative flex h-[5rem] items-center justify-center rounded-[0.5rem] bg-white p-[0.5rem] phone:pt-[0.75rem] phone:pb-[0.25rem]">
                <img src={card ?? src} alt={name} loading="lazy" className="max-h-[3.75rem] max-w-full object-contain" />
              </Pinned>
              <img src={pin} alt="" className="pointer-events-none absolute top-0 left-1/2 z-2 size-[1.5rem] -translate-x-1/2" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
