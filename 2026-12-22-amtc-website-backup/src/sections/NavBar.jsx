import { useState } from 'react'
import Button from '../components/Button.jsx'
import { scrollToSection } from '../components/scrollToSection.js'
import { navLinks } from '../data/content.js'
import logo from '../assets/images/amtc-logo.webp'

export default function NavBar() {
  const [active, setActive] = useState('about')

  return (
    <header className="bg-white">
      <div className="mx-auto flex h-[72px] w-1440 items-center justify-between px-100">
        <a href="#top" onClick={(event) => scrollToSection(event, 'root')} aria-label="AMTC home">
          <img src={logo} alt="Africa Medical Tourism Council" className="h-[40px] w-[47px] object-cover" />
        </a>
        <nav aria-label="Main" className="flex items-center gap-[32px]">
          <ul className="flex h-[32px] items-center gap-[24px]">
            {navLinks.map(({ label, target, width }) => (
              <li key={target}>
                <a
                  href={`#${target}`}
                  onClick={(event) => {
                    setActive(target)
                    scrollToSection(event, target)
                  }}
                  style={{ width }}
                  className={`relative flex h-[32px] items-center whitespace-nowrap text-body-md font-medium after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-primary-950 hover:text-primary-950 hover:after:block ${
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
      </div>
    </header>
  )
}
