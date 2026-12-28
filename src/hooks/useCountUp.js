import { useEffect, useRef, useState } from 'react'

const easeOutCubic = (t) => 1 - (1 - t) ** 3

/**
 * Counts a number up from 0 to `target`, once, when `start` turns true.
 *
 * Until then it shows `target`: the prerendered page, the page before
 * anything is scrolled, and pages without JavaScript all show the real
 * number, never a 0. When `start` turns true the number drops to 0 and
 * counts up over `duration` ms (after `delay` ms) with a smooth ease-out,
 * so only start it for something just coming into view. With `reduced`
 * motion it shows `target` and never animates. It runs only once per
 * page load: scrolling past again does nothing.
 *
 * @returns {number} The number to show now.
 */
export function useCountUp(target, { start, delay = 0, duration = 900, reduced = false }) {
  const [count, setCount] = useState(null) // null until the count begins
  const done = useRef(false)

  useEffect(() => {
    if (reduced || !start || done.current) return undefined

    let frame = 0
    const begin = performance.now() + delay
    const tick = (now) => {
      const progress = Math.min(1, Math.max(0, (now - begin) / duration))
      // Rounded down, so small numbers reach their last step at the end too, not early.
      setCount(Math.floor(target * easeOutCubic(progress)))
      if (progress < 1) frame = requestAnimationFrame(tick)
      else done.current = true
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [start, reduced, target, delay, duration])

  if (reduced) return target
  return count ?? target // when the count has finished, it is the target again
}
