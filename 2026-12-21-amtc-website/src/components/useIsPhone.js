import { useSyncExternalStore } from 'react'

/* Same limit as the phone: classes in index.css. Use it only where the content differs, not the styling. */
const query = window.matchMedia('(width < 533px)')

const subscribe = (onChange) => {
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

export function useIsPhone() {
  return useSyncExternalStore(subscribe, () => query.matches)
}
