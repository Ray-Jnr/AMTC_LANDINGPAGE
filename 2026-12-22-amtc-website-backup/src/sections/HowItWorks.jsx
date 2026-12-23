import LoopVideo from '../components/LoopVideo.jsx'
import hands from '../assets/images/bg-hands.webp'
import handsLeft from '../assets/images/bg-hands-left.webp'
import handsRight from '../assets/images/bg-hands-right.webp'

const steps = [
  {
    video: 'specialist',
    title: 'Discover',
    text: 'Browse participating providers and services on MedCor, a separate platform built for finding care.',
    videoClass: 'top-1/2 left-1/2 size-365 -translate-1/2',
  },
  {
    video: 'medcor-onboarding',
    title: 'Compare and ask',
    text: 'Contact providers with your questions and send a booking request.',
    videoClass: 'top-[calc(50%+1px)] left-1/2 size-338 -translate-1/2',
  },
  {
    video: 'hotels',
    title: 'Plan your stay',
    text: 'Hotels and travel partners in the network help with where to stay and how to get around.',
    videoClass: 'top-[calc(50%+1px)] left-1/2 size-398 -translate-1/2',
  },
  {
    video: 'navala',
    title: 'Stay supported',
    text: 'NAVALA Travel Health offers telemedicine, pharmacy support and 24/7 care coordination',
    videoClass: '-top-116 -left-8 h-508 w-406',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative overflow-hidden pt-95 pb-228">
      {/* On screens wider than 1440px the plain backdrop is extended so the hands keep their place. */}
      <img src={handsLeft} alt="" className="absolute inset-y-0 left-0 h-full w-[calc(50%-719px)] max-w-none" />
      <img src={handsRight} alt="" className="absolute inset-y-0 right-0 h-full w-[calc(50%-719px)] max-w-none" />
      <img src={hands} alt="" className="absolute inset-y-0 left-1/2 h-full w-1440 max-w-none -translate-x-1/2 object-cover" />

      <div className="relative mx-auto w-1440">
        <div className="flex justify-between pr-96 pl-97">
          <h2 className="w-307 font-display text-h2 font-medium text-neutral-900">How the council works</h2>
          <p className="w-607 heading-h4 text-neutral-800">
            You don't have to work it out alone. We're with you from your first question to your safe return.
          </p>
        </div>

        <ol className="mt-38 grid grid-cols-[repeat(2,calc(var(--spacing)*398))] justify-between gap-y-64 px-96">
          {steps.map(({ video, title, text, videoClass }) => (
            <li key={video}>
              <div className="relative h-359 overflow-hidden rounded-[16px] bg-white">
                <LoopVideo name={video} className={`absolute ${videoClass}`} />
              </div>
              <div className="py-[16px]">
                <h3 className="heading-h4 font-medium text-neutral-900">{title}</h3>
                <p className="text-body-md text-neutral-800">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
