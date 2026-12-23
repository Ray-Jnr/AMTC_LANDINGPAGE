import LoopVideo from '../components/LoopVideo.jsx'
import { partnerLogos } from '../data/content.js'
import avatar from '../assets/images/kobby-avatar.webp'

const problems = [
  {
    video: 'scattered-documents',
    title: 'Scattered information',
    text: 'Clinics, hotels and transport operators work separately, so visitors piece the trip together alone.',
    textWidth: 'w-373',
    crop: 'object-center',
    phoneCrop: '',
  },
  {
    video: 'unclear-next-steps',
    title: 'Unclear next steps',
    text: 'Who should I see? Where do I go? Who do I call after I land? Too often nobody has the answer.',
    crop: 'object-[50%_25.8%]',
    phoneCrop: 'phone:scale-[1.137] phone:object-[50%_22.4%]',
  },
  {
    video: 'care-beyond-clinic',
    title: 'Care beyond the clinic door',
    text: 'Recovery needs safe lodging, a ride and someone to ask. A good procedure is only part of a good trip.',
    crop: 'object-[50%_25.8%]',
    phoneCrop: 'phone:scale-[1.137] phone:object-[50%_22.4%]',
  },
]

function LogoStrip({ hidden }) {
  return (
    <ul aria-hidden={hidden} className="flex shrink-0 items-center gap-[3.4375rem] pr-[3.4375rem] phone:gap-[1rem] phone:px-[0.5rem]">
      {partnerLogos.map(({ name, src, w, h, phone }) => (
        <li key={name} className="shrink-0 phone:flex phone:w-[6.5rem] phone:justify-center">
          <img
            src={src}
            alt={hidden ? '' : name}
            style={{ '--w': `${w / 16}rem`, '--h': `${h / 16}rem`, '--phone-w': `${phone[0] / 16}rem`, '--phone-h': `${phone[1] / 16}rem` }}
            className="h-(--h) w-(--w) max-w-none object-cover phone:h-(--phone-h) phone:w-(--phone-w)"
          />
        </li>
      ))}
    </ul>
  )
}

export default function WhyAmtc() {
  return (
    /* The 7px white gap under this section is in the Figma file. Remove mb-7 to close it. */
    <section id="about" className="mb-7 bg-secondary-50 pt-65 pb-65 tablet:py-[3.5rem] phone:mb-0 phone:pt-[3rem] phone:pb-[4rem]">
      <h2 data-reveal="" className="text-center heading-h4 font-semibold phone:px-[1.125rem] phone:font-medium text-neutral-900">Trusted by leading hospitals in Ghana</h2>

      <div data-reveal="" className="mt-[1rem] overflow-hidden phone:mt-[1.5rem]">
        <div className="flex h-[3.75rem] phone:h-[3rem] w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
          {/* Seven copies fill the widest screens (7680px). */}
          {Array.from({ length: 7 }, (_, i) => <LogoStrip key={i} hidden={i > 0} />)}
        </div>
      </div>

      <div className="mx-auto w-1440 pr-96 pl-97 tablet:gutter">
        <p data-reveal="" className="mt-144 tablet:mt-[4rem] phone:mt-[7rem] text-eyebrow font-medium phone:font-semibold text-secondary-950 uppercase">Why AMTC exists</p>
        <h2 data-reveal="" className="mt-[1rem] phone:mt-[0.75rem] w-738 tablet:w-full tablet:max-w-[34rem] font-display text-h2 font-medium text-neutral-900">
          Good care exists in Ghana. Finding it from abroad is the hard part.
        </h2>

        <div className="mt-103 flex items-center gap-26 laptop:items-start tablet:mt-[2.5rem] tablet:grid tablet:grid-cols-3 tablet:gap-[1.25rem] compact:grid-cols-1 compact:gap-[1.5rem] phone:mt-[2rem] phone:gap-[2rem]">
          {problems.map(({ video, title, text, textWidth = 'w-full', crop, phoneCrop }) => (
            <article data-reveal="" key={video} className="w-398 shrink-0 tablet:w-full compact:grid compact:grid-cols-[2fr_3fr] compact:items-center compact:gap-[1.25rem] phone:block">
              <div className="h-188 w-full overflow-hidden rounded-[1rem] tablet:aspect-[4/3] tablet:h-auto phone:aspect-[350/188]">
                <LoopVideo name={video} className={`size-full ${crop} ${phoneCrop}`} />
              </div>
              <div className={`py-[1rem] tablet:w-full tablet:pb-0 compact:py-0 phone:pt-[1rem] ${textWidth}`}>
                <h3 className="heading-h4 font-medium text-neutral-900">{title}</h3>
                <p className="text-body-md text-neutral-800 phone:mt-[0.25rem]">{text}</p>
              </div>
            </article>
          ))}
        </div>

        <figure data-reveal="" className="mt-57 tablet:mt-[3rem] phone:mt-[2rem]">
          <blockquote className="phone:nudge-px font-heading text-h3 font-medium text-neutral-900">“Medical Tourism is a national treasure”</blockquote>
          <figcaption className="mt-[1rem] flex items-center gap-[0.5rem] phone:gap-[0.75rem]">
            <img src={avatar} alt="" className="size-[3.125rem] rounded-full object-cover" />
            <span>
              <span className="block heading-h4 text-[#1d1b20] phone:font-medium phone:text-neutral-900">Dr Kobby Appiah-Sakyi</span>
              <span className="block text-body-md text-[#49454f] phone:text-[0.875rem] phone:leading-[1.25rem] phone:text-neutral-600">Founding President, AMTC</span>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
