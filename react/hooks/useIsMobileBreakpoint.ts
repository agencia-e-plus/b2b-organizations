import { useEffect, useState } from 'react'

const DEFAULT_MOBILE_QUERY = '(max-width: 1200px)'

/**
 * Matches viewport against a media query (default: max-width 767px).
 * Safe for SSR: initial value is false until the effect runs on the client.
 */
export function useIsMobileBreakpoint(
  query: string = DEFAULT_MOBILE_QUERY
): boolean {
  const [matches, setMatches] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return
    }

    const media = window.matchMedia(query)
    setMatches(media.matches)

    const listener = () => setMatches(media.matches)

    media.addEventListener('change', listener)

    return () => media.removeEventListener('change', listener)
  }, [query])

  return matches
}
