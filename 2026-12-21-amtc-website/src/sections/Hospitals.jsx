import ZoomImage from '../components/ZoomImage.jsx'
import badge from '../assets/icons/badge.svg'
import { hospitals } from '../data/content.js'

function HospitalCard({ name, url, image, width = 'w-400' }) {
  return (
    <li data-reveal="" className={`shrink-0 tablet:w-full ${width}`}>
      <ZoomImage src={image} alt={name} className="h-324 tablet:aspect-[400/324] tablet:h-auto phone:aspect-[169/140] rounded-[1rem] phone:rounded-[0.75rem]">
        <img src={badge} alt="" className="absolute top-16 right-17.75 h-24 w-28 tablet:top-[0.75rem] tablet:right-[0.75rem] tablet:h-[1.5rem] tablet:w-[1.75rem] phone:top-[0.43rem] phone:right-[0.37rem] phone:h-[0.65rem] phone:w-[0.74rem]" />
      </ZoomImage>
      <h3 className="nudge-px mt-[0.5rem] text-body-lg font-medium text-[#1c211d] phone:top-0 phone:text-[0.875rem] phone:leading-[1.25rem] phone:text-neutral-900">{name}</h3>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit the ${name} website`}
        className="relative block w-max text-body-md after:absolute after:-inset-x-[0.5rem] after:-inset-y-[0.625rem] text-neutral-700 underline decoration-from-font [text-underline-position:from-font] hover:text-primary-600 phone:my-[0.75rem] phone:text-[0.875rem] phone:leading-[1.25rem] phone:text-neutral-600 phone:underline-offset-[0.0625rem] phone:after:-inset-y-[0.75rem]"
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
    <section id="partners" className="bg-secondary-50 pt-89 pb-80 tablet:py-[4.5rem] phone:py-[4rem]">
      <div className="mx-auto w-1440">
        <h2 data-reveal="" className="pl-110 tablet:gutter font-display text-h2 font-medium text-neutral-900">The hospitals that make up the council</h2>
        {/* Two lists on desktop, one continuous grid on tablets. */}
        <div className="tablet:mt-[2.5rem] tablet:grid tablet:grid-cols-3 tablet:gap-x-[1.25rem] tablet:gap-y-[2rem] tablet:gutter compact:grid-cols-2 phone:mt-[2rem] phone:gap-x-[0.75rem] phone:gap-y-[1.25rem]">
          <ul role="list" className="mt-97 flex gap-26 pl-96 tablet:contents">
            {firstRow.map((hospital, i) => (
              <HospitalCard key={hospital.name} {...hospital} width={i === 2 ? 'w-396' : 'w-400'} />
            ))}
          </ul>
          <ul role="list" className="mt-42 flex flex-wrap gap-x-24 gap-y-32 pl-96 tablet:contents">
            {rest.map((hospital) => (
              <HospitalCard key={hospital.name} {...hospital} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
