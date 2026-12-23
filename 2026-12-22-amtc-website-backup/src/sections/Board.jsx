import background from '../assets/images/bg-board.webp'
import { directors } from '../data/content.js'

export default function Board() {
  return (
    <section className="relative pt-90 pb-147">
      <img src={background} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
      <div className="relative mx-auto w-1440">
        <h2 className="mx-auto w-491 translate-x-[0.5px] font-display text-h2 font-medium text-neutral-900">Meet the board of directors</h2>
        <ul className="mt-115 grid grid-cols-3 gap-x-24 gap-y-32 pr-95 pl-97">
          {directors.map(({ name, role, image }) => (
            <li key={name}>
              {image ? (
                <img src={image} alt={name} loading="lazy" className="h-248 w-full rounded-[16px] object-cover" />
              ) : (
                <div className="h-248 rounded-[16px] bg-neutral-200" />
              )}
              <p className="mt-[14px] text-label-md font-medium text-neutral-950">{name}</p>
              <p className="mt-[8px] text-label-md text-neutral-800">{role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
