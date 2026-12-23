import { useState } from 'react'
import background from '../assets/images/bg-faq.webp'
import illustration from '../assets/images/faq-illustration.webp'
import caret from '../assets/icons/caret-right.svg'
import caretPhone from '../assets/icons/caret-phone.svg'
import { useIsPhone } from '../components/useIsPhone.js'
import { faqs } from '../data/content.js'

export default function Faq() {
  const isPhone = useIsPhone()
  /* The phone design starts with the first answer open. */
  const [open, setOpen] = useState(isPhone ? 0 : null)

  return (
    <section id="faq" className="relative min-h-[38.375rem] tablet:pt-[4.5rem] tablet:pb-[15rem] phone:min-h-0 phone:pt-[4rem] phone:pb-[calc(6rem+(100cqw-2.5rem)*0.5629)] overflow-hidden bg-neutral-950 pt-[5.125rem] pb-[2.5rem]">
      <img src={background} alt="" loading="lazy" className="absolute inset-0 size-full object-cover object-top phone:hidden" />
      <div className="absolute inset-y-0 left-1/2 w-1440 -translate-x-1/2">
        <img data-reveal="" src={illustration} alt="" loading="lazy" className="absolute top-[14.9375rem] left-720 w-715 tablet:top-auto tablet:right-0 tablet:bottom-0 tablet:left-auto tablet:w-[26rem] phone:right-[1.25rem] phone:bottom-[4rem] phone:aspect-[350/197] phone:w-[calc(100%-2.5rem)] phone:object-contain phone:object-top" />
      </div>
      <div className="relative mx-auto w-1440 pl-96 tablet:gutter">
        <p data-reveal="" className="text-body-xl text-neutral-100 phone:text-eyebrow phone:font-semibold">STRAIGHT ANSWERS</p>
        <h2 data-reveal="" className="mt-[1.125rem] phone:mt-[0.75rem] phone:pr-[0.5rem] phone:whitespace-normal w-581 tablet:w-auto tablet:text-left text-center font-display text-h2 font-medium whitespace-pre-wrap text-white">{'What AMTC is, and what  it is not'}</h2>

        <ul className="mt-[4.625rem] flex w-935 laptop:w-860 tablet:mt-[2.5rem] tablet:w-full flex-col gap-[1.5rem] phone:mt-[2rem] phone:gap-0">
          {faqs.map(({ question, answer, weight }, i) => {
            const isOpen = open === i
            return (
              <li data-reveal="" key={question} className="phone:border-b phone:border-neutral-800 phone:py-[1rem]">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex items-center gap-[0.5rem] whitespace-nowrap text-white phone:min-h-[1.75rem] phone:w-full phone:items-start phone:gap-[0.75rem] phone:text-left phone:whitespace-normal"
                  >
                    <img src={isPhone ? caretPhone : caret} alt="" className={`size-[1.5rem] shrink-0 transition-[rotate] duration-[400ms] ease-in-out motion-reduce:transition-none ${isOpen ? 'rotate-90' : ''}`} />
                    <span className="heading-h4 transition-[font-weight] duration-[400ms] ease-in-out motion-reduce:transition-none phone:top-0 phone:font-body phone:text-[1rem] phone:leading-[1.5rem]" style={{ fontWeight: isOpen || isPhone ? 500 : weight }}>{question}</span>
                  </button>
                </h3>
                {/* The row grows from 0 to the height of the answer. */}
                <div
                  id={`faq-${i}`}
                  className={`grid transition-[grid-template-rows,opacity,visibility] duration-[400ms] ease-in-out motion-reduce:transition-none ${isOpen ? 'grid-rows-[1fr]' : 'invisible grid-rows-[0fr] opacity-0'}`}
                >
                  <div className="overflow-hidden">
                    <p className="pt-[1.625rem] text-body-md text-neutral-100 phone:pt-[0.75rem] phone:pl-[2rem] phone:text-neutral-300">{answer}</p>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
