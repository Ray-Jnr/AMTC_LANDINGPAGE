import { useState } from 'react'
import background from '../assets/images/bg-faq.webp'
import illustration from '../assets/images/faq-illustration.webp'
import caret from '../assets/icons/caret-right.svg'
import { faqs } from '../data/content.js'

export default function Faq() {
  const [open, setOpen] = useState(null)

  return (
    <section id="faq" className="relative min-h-[38.375rem] tablet:pt-[4.5rem] tablet:pb-[15rem] overflow-hidden bg-neutral-950 pt-[5.125rem] pb-[2.5rem]">
      <img src={background} alt="" loading="lazy" className="absolute inset-0 size-full object-cover object-top" />
      <div className="absolute inset-y-0 left-1/2 w-1440 -translate-x-1/2">
        <img src={illustration} alt="" loading="lazy" className="absolute top-[14.9375rem] left-720 w-715 tablet:top-auto tablet:right-0 tablet:bottom-0 tablet:left-auto tablet:w-[26rem]" />
      </div>
      <div className="relative mx-auto w-1440 pl-96 tablet:gutter">
        <p className="text-body-xl text-neutral-100">STRAIGHT ANSWERS</p>
        <h2 className="mt-[1.125rem] w-581 tablet:w-auto tablet:text-left text-center font-display text-h2 font-medium whitespace-pre-wrap text-white">{'What AMTC is, and what  it is not'}</h2>

        <ul className="mt-[4.625rem] flex w-935 laptop:w-860 tablet:mt-[2.5rem] tablet:w-full flex-col gap-[1.5rem]">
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
                    className="flex items-center gap-[0.5rem] whitespace-nowrap text-white"
                  >
                    <img src={caret} alt="" className={`size-[1.5rem] ${isOpen ? 'rotate-90' : ''}`} />
                    <span className="heading-h4" style={{ fontWeight: isOpen ? 500 : weight }}>{question}</span>
                  </button>
                </h3>
                <p id={`faq-${i}`} hidden={!isOpen} className="mt-[1.625rem] text-body-md text-neutral-100">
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
