import badge from '../assets/icons/badge.svg'
import { hospitals } from '../data/content.js'

function HospitalCard({ name, url, image, width = 'w-400' }) {
  return (
    <li className={`shrink-0 ${width}`}>
      <div className="relative h-324 overflow-hidden rounded-[16px]">
        <img src={image} alt={name} loading="lazy" className="size-full object-cover" />
        <img src={badge} alt="" className="absolute top-16 right-17.75 h-24 w-28" />
      </div>
      <h3 className="nudge-px mt-[8px] text-body-lg font-medium text-[#1c211d]">{name}</h3>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit the ${name} website`}
        className="block w-max text-body-md text-neutral-700 underline decoration-from-font [text-underline-position:from-font] hover:text-primary-600"
      >
        Visit Website
      </a>
    </li>
  )
}

export default function Hospitals() {
  /* The first row in Figma has slightly different spacing and a narrower third card. */
  const firstRow = hospitals.slice(0, 3)
  const rest = hospitals.slice(3)

  return (
    <section id="partners" className="bg-secondary-50 pt-89 pb-80">
      <div className="mx-auto w-1440">
        <h2 className="pl-110 font-display text-h2 font-medium text-neutral-900">The hospitals that make up the council</h2>
        <ul className="mt-97 flex gap-26 pl-96">
          {firstRow.map((hospital, i) => (
            <HospitalCard key={hospital.name} {...hospital} width={i === 2 ? 'w-396' : 'w-400'} />
          ))}
        </ul>
        <ul className="mt-42 flex flex-wrap gap-x-24 gap-y-32 pl-96">
          {rest.map((hospital) => (
            <HospitalCard key={hospital.name} {...hospital} />
          ))}
        </ul>
      </div>
    </section>
  )
}
