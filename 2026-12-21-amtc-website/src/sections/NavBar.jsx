import { useEffect, useState } from 'react'
import Button from '../components/Button.jsx'
import { scrollToSection } from '../components/scrollToSection.js'
import { navLinks } from '../data/content.js'
import logo from '../assets/images/amtc-logo.webp'

export default function NavBar() {
  const [active, setActive] = useState('about')
  const [open, setOpen] = useState(false)

  /* While the menu is open: Escape or a wider screen closes it, and the page behind stays still. */
  useEffect(() => {
    if (!open) return
    const close = () => setOpen(false)
    const onKey = (event) => event.key === 'Escape' && close()
    const wide = window.matchMedia('(min-width: 768px)')
    document.addEventListener('keydown', onKey)
    wide.addEventListener('change', close)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', close)
      document.body.style.overflow = ''
    }
  }, [open])

  const goTo = (event, target) => {
    setActive(target)
    setOpen(false)
    scrollToSection(event, target)
  }

  return (
    <header className="relative z-10 bg-white">
      <div className="mx-auto flex h-[4.5rem] w-1440 items-center justify-between px-100 tablet:gutter compact:h-[4rem]">
        <a href="#top" onClick={(event) => scrollToSection(event, 'root')} aria-label="AMTC home">
          <img src={logo} alt="African Medical Tourism Council" className="h-[2.5rem] w-[2.9375rem] object-cover" />
        </a>

        <nav aria-label="Main" className="flex items-center gap-[2rem] compact:hidden">
          <ul className="flex h-[2rem] items-center gap-[1.5rem]">
            {navLinks.map(({ label, target, width }) => (
              <li key={target}>
                <a
                  href={`#${target}`}
                  onClick={(event) => goTo(event, target)}
                  style={{ width: `${width / 16}rem` }}
                  className={`relative flex h-[2rem] items-center text-[1rem] leading-[1.5rem] font-medium whitespace-nowrap after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-primary-950 hover:text-primary-950 hover:after:block ${
                    active === target ? 'text-primary-950 after:block' : 'text-neutral-700 after:hidden'
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <Button target="enquiry" size="md">Start an enquiry</Button>
        </nav>

        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
          className="-mr-[0.75rem] hidden size-[3rem] items-center justify-center compact:flex"
        >
          <svg viewBox="0 0 24 24" className="size-[1.5rem]" fill="none" stroke="#1a1717" strokeWidth="2" strokeLinecap="round" aria-hidden>
            <path d={open ? 'M5 5L19 19M19 5L5 19' : 'M3 6H21M3 12H21M3 18H21'} />
          </svg>
        </button>
      </div>

      {open && (
        <nav id="menu" aria-label="Menu" className="absolute inset-x-0 top-full hidden h-[calc(100dvh-4rem)] overflow-y-auto bg-white py-[1.5rem] gutter compact:block">
          <ul>
            {navLinks.map(({ label, target }) => (
              <li key={target} className="border-b border-neutral-200">
                <a
                  href={`#${target}`}
                  onClick={(event) => goTo(event, target)}
                  className={`block py-[1rem] font-heading text-[1.25rem] leading-[1.75rem] font-medium ${active === target ? 'text-primary-800' : 'text-neutral-900'}`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <Button target="enquiry" size="full" className="mt-[1.5rem]" onClick={() => setOpen(false)}>Start an enquiry</Button>
        </nav>
      )}
    </header>
  )
}
