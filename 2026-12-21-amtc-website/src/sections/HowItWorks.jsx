import LoopVideo from '../components/LoopVideo.jsx'
import hands from '../assets/images/bg-hands.webp'
import handsLeft from '../assets/images/bg-hands-left.webp'
import handsRight from '../assets/images/bg-hands-right.webp'

const steps = [
  {
    video: 'specialist',
    title: 'Discover',
    text: 'Browse participating providers and services on MedCor, a separate platform built for finding care.',
    fitted: true,
    videoClass: 'top-[calc(50%+0.03125rem)] left-1/2 aspect-square w-[91.96%] -translate-1/2',
  },
  {
    video: 'medcor-onboarding',
    title: 'Compare and ask',
    text: 'Contact providers with your questions and send a booking request.',
    fitted: true,
    videoClass: 'top-[calc(50%+0.03125rem)] left-1/2 aspect-square w-[84.925%] -translate-1/2',
  },
  {
    video: 'hotels',
    title: 'Plan your stay',
    text: 'Hotels and travel partners in the network help with where to stay and how to get around.',
    videoClass: 'top-[calc(50%+0.0625rem)] left-1/2 aspect-square w-full -translate-1/2',
  },
  {
    video: 'navala',
    title: 'Stay supported',
    text: 'NAVALA Travel Health offers telemedicine, pharmacy support and 24/7 care coordination',
    videoClass: '-top-[32.312%] -left-[2.01%] aspect-[406/508] w-[102.01%]',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative overflow-hidden pt-95 pb-228 laptop:pb-120 tablet:py-[4.5rem] phone:py-[4rem]">
      {/* On screens wider than 1440px the plain backdrop is extended so the hands keep their place. */}
      <img src={handsLeft} alt="" className="absolute inset-y-0 left-0 h-full w-[calc(50%-44.9375rem)] max-w-none" />
      <img src={handsRight} alt="" className="absolute inset-y-0 right-0 h-full w-[calc(50%-44.9375rem)] max-w-none" />
      <img src={hands} alt="" className="absolute inset-y-0 left-1/2 h-full w-1440 max-w-none -translate-x-1/2 object-cover" />

      {/* Tablets: fade behind the heading, and white cards over the photo, as in the mobile design. */}
      <div className="absolute inset-x-0 top-0 hidden h-[18rem] bg-linear-to-b from-[#f4f2f2f5] via-[#f4f2f2e6] via-70% to-[#f4f2f200] tablet:block phone:h-full phone:bg-[linear-gradient(180deg,#f4f2f2f5_0%,#f4f2f2e6_17%,#f4f2f200_25%)]" />

      <div className="relative mx-auto w-1440">
        <div className="flex justify-between pr-96 pl-97 tablet:flex-col tablet:gap-[1rem] phone:gap-[0.75rem] tablet:gutter">
          <h2 data-reveal="" className="w-307 tablet:w-full font-display text-h2 font-medium text-neutral-900">How the council works</h2>
          <p data-reveal="" className="w-607 heading-h4 tablet:w-full tablet:max-w-[34rem] text-neutral-800 phone:top-[0.0625rem] phone:font-body phone:text-[1.125rem] phone:leading-[1.75rem]">
            You don't have to work it out alone. We're with you from your first question to your safe return.
          </p>
        </div>

        <ol className="mt-38 grid grid-cols-[repeat(2,calc(var(--spacing)*398))] justify-between gap-y-64 px-96 tablet:mt-[2.5rem] tablet:grid-cols-2 tablet:gap-[1.5rem] tablet:gutter compact:gap-[1rem] phone:mt-[2rem] phone:grid-cols-1 phone:gap-[2rem]">
          {steps.map(({ video, title, text, fitted, videoClass }) => (
            <li data-reveal="" key={video} className="tablet:rounded-[1.5rem] tablet:bg-white tablet:p-[0.75rem] phone:rounded-[1rem] phone:pb-[1rem]">
              <div className="relative aspect-[398/359] phone:aspect-[326/294] overflow-hidden rounded-[1rem] phone:rounded-[1.6rem] bg-white">
                <LoopVideo name={video} fitted={fitted} className={`absolute ${videoClass}`} />
              </div>
              <div className="py-[1rem] tablet:pb-[0.5rem] phone:pt-[0.75rem] phone:pb-0">
                <h3 className="heading-h4 font-medium text-neutral-900">{title}</h3>
                <p className="text-body-md text-neutral-800 tablet:mt-[0.25rem]">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
