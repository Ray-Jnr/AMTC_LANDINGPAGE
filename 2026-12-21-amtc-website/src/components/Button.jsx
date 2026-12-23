import { scrollToSection } from './scrollToSection.js'

const variants = {
  primary: 'bg-primary-600 text-white hover:bg-primary-700 px-[1.25rem] py-[0.75rem]',
  outline: 'border border-primary-100 text-primary-50 hover:bg-white/10 px-[1.25rem] py-[0.75rem]',
}
const sizes = {
  sm: 'text-[0.875rem] leading-[1.0625rem] font-semibold phone:block phone:w-full phone:text-center phone:text-[1rem] phone:leading-[1.5rem]',
  md: 'w-[10.125rem] text-center text-[1rem] leading-[1.5rem]',
  full: 'block text-center text-[1rem] leading-[1.5rem] font-semibold',
}

/* A link styled as a button that scrolls to a section of the page. */
export default function Button({ target, onClick, variant = 'primary', size = 'sm', className = '', children }) {
  return (
    <a
      href={`#${target}`}
      onClick={(event) => {
        onClick?.()
        scrollToSection(event, target)
      }}
      className={`shrink-0 rounded-[0.5rem] whitespace-nowrap transition-colors ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </a>
  )
}
