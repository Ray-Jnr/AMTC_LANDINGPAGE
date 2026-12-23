import background from '../assets/images/bg-board.webp'
import { directors } from '../data/content.js'

export default function Board() {
  return (
    <section className="relative pt-90 pb-147 tablet:py-[4.5rem]">
      <img src={background} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
      <div className="relative mx-auto w-1440">
        <h2 className="mx-auto w-491 tablet:w-auto tablet:text-center translate-x-[0.03125rem] font-display text-h2 font-medium text-neutral-900">Meet the board of directors</h2>
        <ul className="mt-115 grid grid-cols-3 gap-x-24 gap-y-32 pr-95 pl-97 tablet:mt-[3rem] tablet:gap-x-[1.25rem] tablet:gap-y-[2rem] tablet:gutter compact:grid-cols-2">
          {directors.map(({ name, role, image }) => (
            <li key={name}>
              {image ? (
                <img src={image} alt={name} loading="lazy" className="aspect-[400/248] w-full rounded-[1rem] object-cover" />
              ) : (
                <div className="aspect-[400/248] rounded-[1rem] bg-neutral-200" />
              )}
              <p className="mt-[0.875rem] text-label-md font-medium text-balance text-neutral-950">{name}</p>
              <p className="mt-[0.5rem] text-label-md text-neutral-800">{role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
