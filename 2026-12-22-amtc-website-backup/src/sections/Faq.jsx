import { useState } from 'react'
import background from '../assets/images/bg-faq.webp'
import illustration from '../assets/images/faq-illustration.webp'
import caret from '../assets/icons/caret-right.svg'
import { faqs } from '../data/content.js'

export default function Faq() {
  const [open, setOpen] = useState(null)

  return (
    <section id="faq" className="relative min-h-[614px] overflow-hidden bg-neutral-950 pt-[82px] pb-[40px]">
      <img src={background} alt="" loading="lazy" className="absolute inset-0 size-full object-cover object-top" />
      <div className="absolute inset-y-0 left-1/2 w-1440 -translate-x-1/2">
        <img src={illustration} alt="" loading="lazy" className="absolute top-[239px] left-720 w-715" />
      </div>
      <div className="relative mx-auto w-1440 pl-96">
        <p className="text-body-xl text-neutral-100">STRAIGHT ANSWERS</p>
        <h2 className="mt-[18px] w-581 text-center font-display text-h2 font-medium whitespace-pre-wrap text-white">{'What AMTC is, and what  it is not'}</h2>

        <ul className="mt-[74px] flex w-935 flex-col gap-[24px]">
          {faqs.map(({ question, answer, weight }, i) => {
            const isOpen = open === i
            return (
              <li key={question}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex items-center gap-[8px] whitespace-nowrap text-white"
                  >
                    <img src={caret} alt="" className={`size-[24px] ${isOpen ? 'rotate-90' : ''}`} />
                    <span className="heading-h4" style={{ fontWeight: isOpen ? 500 : weight }}>{question}</span>
                  </button>
                </h3>
                <p id={`faq-${i}`} hidden={!isOpen} className="mt-[26px] text-body-md text-neutral-100">
                  {answer}
                </p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
