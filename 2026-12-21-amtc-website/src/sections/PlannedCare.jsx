import ZoomImage from '../components/ZoomImage.jsx'
import background from '../assets/images/bg-planned-care.webp'
import surgery from '../assets/images/cosmetic-surgery.webp'
import dentistry from '../assets/images/cosmetic-dentistry.webp'
import specialist from '../assets/images/specialist-care.webp'

function Copy({ title, text, className }) {
  return (
    <div data-reveal="" className={`shrink-0 tablet:w-full ${className}`}>
      <h3 className="font-display text-h2 font-[550] text-neutral-900 phone:text-[1.25rem] phone:leading-[1.4] phone:font-medium phone:tracking-normal">{title}</h3>
      <p className="w-460 max-w-full text-body-md tablet:mt-[0.5rem] phone:mt-[0.25rem] tablet:w-auto text-neutral-800">{text}</p>
    </div>
  )
}

export default function PlannedCare() {
  return (
    <section className="relative pt-95 pb-95 tablet:py-[4.5rem] phone:py-[4rem]">
      <img src={background} alt="" className="absolute inset-0 size-full phone:object-cover" />
      <div className="relative mx-auto w-1440">
        <div className="pl-97 tablet:gutter">
          <h2 data-reveal="" className="font-display text-h2 font-medium whitespace-nowrap text-neutral-900 compact:whitespace-normal">Planned care, with people who know the way.</h2>
          <p data-reveal="" className="mt-[1.5rem] phone:mt-[0.75rem] w-[40.125rem] max-w-full phone:nudge-px text-body-xl text-neutral-700 phone:text-neutral-600">
            Our focus is elective and specialist treatment that you can prepare for in advance, from the first consultation to follow-up care.
          </p>
        </div>

        <div className="mt-148 flex items-center gap-87 pl-97 tablet:mt-[3.5rem] tablet:grid tablet:grid-cols-2 tablet:gap-[2.5rem] tablet:gutter compact:gap-[1.5rem] phone:mt-[2rem] phone:flex phone:flex-col phone:gap-[1rem]">
          <ZoomImage data-reveal="" src={surgery} alt="A patient's face marked up before cosmetic surgery" className="shrink-0 h-573 w-609 rounded-[1rem] tablet:aspect-[609/600] tablet:h-auto tablet:w-full phone:aspect-[350/263] phone:rounded-[0.75rem]" />
          <Copy
            className="w-472"
            title="Cosmetic surgery"
            text="Clinics, hotels and transport operators work separately, so visitors piece the trip together alone."
          />
        </div>

        <div className="mt-64 flex items-center gap-87 pl-184 tablet:mt-[2.5rem] tablet:grid tablet:grid-cols-2 tablet:gap-[2.5rem] tablet:gutter compact:gap-[1.5rem] phone:mt-[2rem] phone:flex phone:flex-col phone:gap-[1rem]">
          <Copy className="w-464" title="Cosmetic dentistry" text="Planned dental treatment you can schedule around your travel dates." />
          <ZoomImage data-reveal="" src={dentistry} alt="A dentist treating a patient" className="shrink-0 phone:order-first h-638 w-609 rounded-[0.75rem] tablet:aspect-[609/600] tablet:h-auto tablet:w-full phone:aspect-[350/263] phone:rounded-[0.75rem]" />
        </div>

        <div className="mt-64 flex items-center gap-87 pl-99 tablet:mt-[2.5rem] tablet:grid tablet:grid-cols-2 tablet:gap-[2.5rem] tablet:gutter compact:gap-[1.5rem] phone:mt-[2rem] phone:flex phone:flex-col phone:gap-[1rem]">
          <ZoomImage data-reveal="" src={specialist} alt="A specialist in scrubs greeting a colleague" className="shrink-0 h-638 w-609 rounded-[0.75rem] tablet:aspect-[609/600] tablet:h-auto tablet:w-full phone:aspect-[350/263] phone:rounded-[0.75rem]" />
          <Copy className="w-464" title="Specialist hospital care" text="Specialist consultations and procedures at hospitals taking part in the network." />
        </div>
      </div>
    </section>
  )
}
