import treatment from '../assets/images/treatment-coordination.webp'
import accreditation from '../assets/images/hospital-accreditation.webp'
import tourism from '../assets/images/tourism-hospitality.webp'
import policy from '../assets/images/policy-advocating.webp'
import badge from '../assets/icons/badge-large.svg'

function Objective({ image, alt, title, text, className = '', imageClass = 'h-348', children }) {
  return (
    <article className={`flex flex-col ${className}`}>
      <div className={`relative w-full overflow-hidden rounded-[16px] ${imageClass}`}>
        <img src={image} alt={alt} loading="lazy" className="absolute inset-0 size-full object-cover" />
        {children}
      </div>
      <h3 className="mt-[16px] h-[47px] heading-h4 leading-[48px] font-medium tracking-[-0.015em] text-white">{title}</h3>
      <p className="mt-[8px] w-[511px] max-w-full text-body-md text-tertiary-100">{text}</p>
    </article>
  )
}

export default function CoreObjectives() {
  return (
    <section className="bg-tertiary-950 pt-100 pb-[138.34px]">
      <div className="mx-auto w-1440 pr-96 pl-97">
        <div className="mx-auto w-309 text-tertiary-50">
          <p className="pl-[1px] text-center text-eyebrow font-medium uppercase">Our foundation</p>
          <h2 className="mt-[9px] font-display text-h2 font-medium">Core Objectives</h2>
        </div>

        <div className="mt-64 grid grid-cols-2 gap-x-23 gap-y-[39.33px]">
          <Objective
            className="row-span-2"
            imageClass="grow"
            image={treatment}
            alt="A doctor explaining treatment options to a patient"
            title="Treatment Coordination"
            text="We help patients find trusted hospitals and specialists in Ghana, and guide them through booking, paperwork and follow-up."
          />
          <Objective
            image={accreditation}
            alt="A partner hospital building and its grounds"
            title="Hospital Accreditation"
            text="Maintaining rigorous quality and safety standards for partner facilities through continuous vetting and certification programmes."
          >
            <img src={badge} alt="" className="absolute top-31 left-518 size-56" />
          </Objective>
          <Objective
            image={tourism}
            alt="Two travellers walking through an airport terminal"
            title="Tourism & Hospitality Coordination"
            text="Hotel reservations, airport transfers, car rentals and tours help patients and families enjoy Ghana while receiving expert care."
          />
          <Objective
            className="col-span-2"
            image={policy}
            alt="Council members and stakeholders in a group photo"
            title="Policy Advocating"
            text="Collaborating with governments and stakeholders to support healthcare infrastructure and patient protection across Africa."
          />
        </div>
      </div>
    </section>
  )
}
