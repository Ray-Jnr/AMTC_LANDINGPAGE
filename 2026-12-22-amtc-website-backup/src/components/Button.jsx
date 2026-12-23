import { scrollToSection } from './scrollToSection.js'

const variants = {
  primary: 'bg-primary-600 text-white hover:bg-primary-700 px-[20px] py-[12px]',
  outline: 'border border-primary-100 text-primary-50 hover:bg-white/10 px-[20px] py-[12px]',
}
const sizes = {
  sm: 'text-[14px] leading-[17px] font-semibold',
  md: 'w-[162px] text-body-md',
}

/* A link styled as a button that scrolls to a section of the page. */
export default function Button({ target, variant = 'primary', size = 'sm', children }) {
  return (
    <a
      href={`#${target}`}
      onClick={(event) => scrollToSection(event, target)}
      className={`shrink-0 rounded-[8px] whitespace-nowrap transition-colors ${variants[variant]} ${sizes[size]}`}
    >
      {children}
    </a>
  )
}
