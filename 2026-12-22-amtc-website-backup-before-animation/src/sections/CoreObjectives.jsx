import treatment from '../assets/images/treatment-coordination.webp'
import accreditation from '../assets/images/hospital-accreditation.webp'
import tourism from '../assets/images/tourism-hospitality.webp'
import policy from '../assets/images/policy-advocating.webp'
import badge from '../assets/icons/badge-large.svg'

function Objective({ image, alt, title, text, className = '', imageClass = 'h-348 tablet:h-auto tablet:aspect-[612/348] phone:aspect-[350/199]', children }) {
  return (
    <article className={`flex flex-col ${className}`}>
      <div className={`relative w-full overflow-hidden rounded-[1rem] phone:rounded-[0.75rem] ${imageClass}`}>
        <img src={image} alt={alt} loading="lazy" className="absolute inset-0 size-full object-cover" />
        {children}
      </div>
      <h3 className="mt-[1rem] h-[2.9375rem] heading-h4 leading-[3rem] tablet:h-auto tablet:leading-[1.3] phone:leading-[1.4] font-medium tracking-[-0.015em] phone:tracking-normal text-white">{title}</h3>
      <p className="mt-[0.5rem] w-[31.9375rem] max-w-full tablet:mt-[0.5rem] text-body-md text-tertiary-100">{text}</p>
    </article>
  )
}

export default function CoreObjectives() {
  return (
    <section className="bg-tertiary-950 pt-100 tablet:py-[4.5rem] phone:py-[4rem] pb-[8.64625rem]">
      <div className="mx-auto w-1440 pr-96 pl-97 tablet:gutter">
        <div className="mx-auto w-309 text-tertiary-50 tablet:w-auto tablet:text-center">
          <p className="pl-[0.0625rem] text-center text-eyebrow font-medium uppercase phone:pl-0 phone:font-semibold">Our foundation</p>
          <h2 className="mt-[0.5625rem] phone:mt-[0.75rem] font-display text-h2 font-medium">Core Objectives</h2>
        </div>

        <div className="mt-64 grid tablet:mt-[2.5rem] tablet:gap-x-[1.25rem] tablet:gap-y-[2.25rem] phone:mt-[2rem] phone:grid-cols-1 phone:gap-y-[2rem] grid-cols-2 gap-x-23 gap-y-[2.45812rem]">
          <Objective
            className="row-span-2 compact:col-span-2 compact:row-span-1 phone:col-span-1"
            imageClass="grow compact:aspect-[16/11] phone:aspect-[350/420]"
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
            <img src={badge} alt="" className="absolute top-31 left-518 size-56 tablet:top-[1rem] tablet:right-[1rem] tablet:left-auto tablet:size-[2.5rem] phone:top-[8.91%] phone:right-auto phone:left-[84.64%] phone:size-auto phone:w-[9.15%]" />
          </Objective>
          <Objective
            image={tourism}
            alt="Two travellers walking through an airport terminal"
            title="Tourism & Hospitality Coordination"
            text="Hotel reservations, airport transfers, car rentals and tours help patients and families enjoy Ghana while receiving expert care."
          />
          <Objective
            className="col-span-2 phone:col-span-1"
            imageClass="aspect-[1247/348] compact:aspect-[2/1] phone:aspect-[350/200]"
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
