import { useEffect, useState } from 'react'

/**
 * True once the element is scrolled into view, having started the page
 * load off screen. Something already on screen when the page opens (a
 * short screen, a link straight to the section) never counts, so an
 * entrance played on this is only ever seen by someone scrolling to it.
 *
 * @param {React.RefObject<Element>} ref
 * @param {object} [options]
 * @param {boolean} [options.enabled=true] Off (e.g. with reduced motion): never true.
 */
export function useScrolledIntoView(ref, { enabled = true } = {}) {
  const [entered, setEntered] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!enabled || !element) return undefined

    let first = true
    const observer = new IntersectionObserver(([entry]) => {
      const startedOnScreen = first && entry.isIntersecting
      first = false
      if (startedOnScreen) observer.disconnect()
      else if (entry.isIntersecting) {
        setEntered(true)
        observer.disconnect()
      }
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref, enabled])

  return entered
}
