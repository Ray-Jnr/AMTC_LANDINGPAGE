import { clsx } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

/* Tells tailwind-merge that these are text sizes. Otherwise it treats them as colours and drops them. */
const twMerge = extendTailwindMerge({
  extend: {
    theme: { text: ['display', 'h2', 'h3', 'h4', 'body-xl', 'body-lg', 'body-md', 'label-md', 'eyebrow'] },
  },
})

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}
