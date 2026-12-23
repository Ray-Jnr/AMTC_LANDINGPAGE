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
  },
  {
    video: 'unclear-next-steps',
    title: 'Unclear next steps',
    text: 'Who should I see? Where do I go? Who do I call after I land? Too often nobody has the answer.',
    crop: 'object-[50%_25.8%]',
  },
  {
    video: 'care-beyond-clinic',
    title: 'Care beyond the clinic door',
    text: 'Recovery needs safe lodging, a ride and someone to ask. A good procedure is only part of a good trip.',
    crop: 'object-[50%_25.8%]',
  },
]

function LogoStrip({ hidden }) {
  return (
    <ul aria-hidden={hidden} className="flex shrink-0 items-center gap-[55px] pr-[55px]">
      {partnerLogos.map(({ name, src, w, h }) => (
        <li key={name} className="shrink-0">
          <img src={src} alt={hidden ? '' : name} width={w} height={h} style={{ width: w, height: h }} className="max-w-none object-cover" />
        </li>
      ))}
    </ul>
  )
}

export default function WhyAmtc() {
  return (
    /* The 7px white gap under this section is in the Figma file. Remove mb-7 to close it. */
    <section id="about" className="mb-7 bg-secondary-50 pt-65 pb-65">
      <h2 className="text-center heading-h4 font-semibold text-neutral-900">Trusted by leading hospitals in Ghana</h2>

      <div className="mt-[16px] overflow-hidden">
        <div className="flex h-[60px] w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:animate-none">
          <LogoStrip />
          <LogoStrip hidden />
          <LogoStrip hidden />
          <LogoStrip hidden />
        </div>
      </div>

      <div className="mx-auto w-1440 pr-96 pl-97">
        <p className="mt-144 text-eyebrow font-medium text-secondary-950 uppercase">Why AMTC exists</p>
        <h2 className="mt-[16px] w-738 font-display text-h2 font-medium text-neutral-900">
          Good care exists in Ghana. Finding it from abroad is the hard part.
        </h2>

        <div className="mt-103 flex items-center gap-26">
          {problems.map(({ video, title, text, textWidth = 'w-full', crop }) => (
            <article key={video} className="w-398 shrink-0">
              <LoopVideo name={video} className={`h-188 w-full rounded-[16px] ${crop}`} />
              <div className={`py-[16px] ${textWidth}`}>
                <h3 className="heading-h4 font-medium text-neutral-900">{title}</h3>
                <p className="text-body-md text-neutral-800">{text}</p>
              </div>
            </article>
          ))}
        </div>

        <figure className="mt-57">
          <blockquote className="font-heading text-h3 font-medium text-neutral-900">“Medical Tourism is a national treasure”</blockquote>
          <figcaption className="mt-[16px] flex items-center gap-[8px]">
            <img src={avatar} alt="" className="size-[50px] rounded-full object-cover" />
            <span>
              <span className="block heading-h4 text-[#1d1b20]">Dr Kobby Appiah-Sakyi</span>
              <span className="block text-body-md text-[#49454f]">Founding President, AMTC</span>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
