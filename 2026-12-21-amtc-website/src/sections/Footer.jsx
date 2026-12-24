import wordmark from '../assets/images/amtc-wordmark.svg'
import { scrollToSection } from '../components/scrollToSection.js'
import { footerLinks, PRIVACY_POLICY_URL, socialLinks } from '../data/content.js'

const listClass = 'flex gap-x-[2rem] phone:grid phone:grid-cols-2 phone:gap-x-[1rem] phone:gap-y-[0.5rem]'
const headingClass = 'mb-[0.5rem] hidden text-eyebrow font-semibold uppercase phone:block'
const dividerClass = 'my-[2rem] hidden h-px w-full bg-footer-text/32 phone:block'

/* The area people can tap is taller than the text. Without a url the label shows but cannot be clicked. */
function FooterLink({ url, onClick, external, children }) {
  const className =
    '-my-[0.5rem] flex w-[var(--width,auto)] items-center justify-between gap-[0.5rem] py-[0.5rem] text-label-md font-medium whitespace-nowrap phone:my-0 phone:w-fit phone:h-[2.75rem] phone:py-0 phone:text-[1rem] phone:leading-[1.5rem]'
  const content = (
    <>
      {children}
      {external && (
        <svg viewBox="0 0 12 12" className="size-[0.75rem]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M2 10L10 2M3.5 2H10V8.5" />
        </svg>
      )}
    </>
  )
  if (!url) return <span className={className}>{content}</span>
  return (
    <a
      href={url}
      onClick={onClick}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      className={`${className} rounded-[0.25rem] underline-offset-4 outline-offset-2 outline-footer-text hover:underline focus-visible:outline-2`}
    >
      {content}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  )
}

export default function Footer() {
  return (
    <footer className="bg-footer text-footer-text">
      <div
        data-reveal=""
        className="mx-auto flex w-1440 justify-between gap-x-[0.5rem] pt-61 px-100 tablet:flex-col tablet:gap-y-[2rem] tablet:pt-[3.5rem] tablet:gutter phone:gap-0 phone:pt-[3rem]"
      >
        <div className="order-2 flex shrink-0 flex-col items-end gap-[1rem] tablet:order-none tablet:items-start phone:items-stretch phone:gap-0">
          <nav aria-label="Footer" className="order-2 phone:order-none">
            <h2 className={headingClass}>Explore</h2>
            <ul className={listClass}>
              {footerLinks.map(({ label, width, target }) => (
                <li key={target} style={{ '--width': `${width / 16}rem` }}>
                  <FooterLink url={`#${target}`} onClick={(event) => scrollToSection(event, target)}>{label}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className={dividerClass} />
          <div>
            <h2 className={headingClass}>Follow us</h2>
            <ul className={listClass}>
              {socialLinks.map(({ label, width, url }) => (
                <li key={label} style={{ '--width': `${width / 16}rem` }}><FooterLink url={url} external>{label}</FooterLink></li>
              ))}
            </ul>
          </div>
          <div className={dividerClass} />
        </div>

        <div className="flex min-w-0 flex-1 flex-wrap content-start gap-x-[2rem] gap-y-[1rem] phone:flex-col phone:gap-y-[0.25rem]">
          <p className="text-label-md phone:order-2">© {new Date().getFullYear()} African Medical Tourism Council. All rights reserved.</p>
          <FooterLink url={PRIVACY_POLICY_URL}>Privacy Policy</FooterLink>
        </div>
      </div>

      {/* Runs edge to edge and is cut off at the bottom, as designed. */}
      <div className="mt-[calc(var(--spacing)*105.72)] aspect-[1440/343.28] overflow-hidden tablet:mt-[3.5rem] phone:mt-[2rem] phone:aspect-[390/92]">
        <img src={wordmark} alt="AMTC" className="w-full" />
      </div>
    </footer>
  )
}
