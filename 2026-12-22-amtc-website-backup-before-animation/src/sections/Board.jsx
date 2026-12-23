import background from '../assets/images/bg-board.webp'
import { useIsPhone } from '../components/useIsPhone.js'
import { directors } from '../data/content.js'

export default function Board() {
  const isPhone = useIsPhone()

  return (
    <section className="relative pt-90 pb-147 tablet:py-[4.5rem] phone:py-[4rem]">
      <img src={background} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
      <div className="relative mx-auto w-1440">
        <h2 className="mx-auto w-491 tablet:w-auto tablet:text-center translate-x-[0.03125rem] phone:translate-x-0 font-display text-h2 font-medium text-neutral-900">Meet the board of directors</h2>
        <ul className="mt-115 grid grid-cols-3 gap-x-24 gap-y-32 pr-95 pl-97 tablet:mt-[3rem] tablet:gap-x-[1.25rem] tablet:gap-y-[2rem] tablet:gutter compact:grid-cols-2 phone:mt-[2rem] phone:gap-x-[0.75rem] phone:gap-y-[1.5rem]">
          {directors.map(({ name, phoneName = name, role, image }) => (
            <li key={name}>
              {image ? (
                <img src={image} alt={name} loading="lazy" className="aspect-[400/248] w-full rounded-[1rem] phone:aspect-[169/160] phone:rounded-[0.75rem] object-cover" />
              ) : (
                <div className="aspect-[400/248] rounded-[1rem] phone:aspect-[169/160] phone:rounded-[0.75rem] bg-neutral-200" />
              )}
              <p className="mt-[0.875rem] phone:mt-[0.5rem] text-label-md font-medium text-balance phone:text-wrap text-neutral-950">{isPhone ? phoneName : name}</p>
              <p className="mt-[0.5rem] text-label-md text-neutral-800 phone:mt-[0.25rem] phone:text-[0.75rem] phone:leading-[1rem]">{role}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
