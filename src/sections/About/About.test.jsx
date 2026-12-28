import { act, render, screen, waitFor, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { about } from '../../content/content'
import { applySettings, DEFAULT_SETTINGS } from '../../utils/displaySettings'
import { About } from './About'

/* An IntersectionObserver the test moves: report(true) puts the highlights on screen. */
let observers = []
class FakeObserver {
  constructor(callback) {
    this.callback = callback
    observers.push(this)
  }
  observe(target) {
    this.target = target
  }
  disconnect() {
    observers = observers.filter((observer) => observer !== this)
  }
  unobserve() {}
}
const report = (isIntersecting) => act(() => observers.forEach((observer) => observer.callback([{ isIntersecting, target: observer.target }])))

/* What a sighted visitor sees for each highlight, e.g. "700+". */
const shownValues = () => {
  return within(screen.getByLabelText(about.statsLabel))
    .getAllByRole('definition')
    .map((value) => value.querySelector('.statCount')?.textContent ?? value.textContent)
}
const finalValues = about.stats.map((stat) => (typeof stat.value === 'number' ? String(stat.value) : stat.value))

beforeEach(() => {
  observers = []
  vi.stubGlobal('IntersectionObserver', FakeObserver)
})

afterEach(() => {
  vi.unstubAllGlobals()
  applySettings(DEFAULT_SETTINGS)
})

describe('About highlights', () => {
  it('show their final values before anything is scrolled', () => {
    render(<About />)
    expect(shownValues()).toEqual(finalValues)
  })

  it('keep their final values when already on screen as the page opens', () => {
    render(<About />)
    report(true)
    expect(shownValues()).toEqual(finalValues)
  })

  it('count up when scrolled into view, and end on the final values', async () => {
    render(<About />)
    report(false) // off screen as the page opens
    report(true) // then scrolled to

    await waitFor(() => expect(Number(shownValues()[1])).toBeLessThan(700))
    await waitFor(() => expect(shownValues()).toEqual(finalValues), { timeout: 3000 })
  })

  it('never count with reduced motion', () => {
    applySettings({ motion: 'reduced' })
    render(<About />)
    report(false)
    report(true)
    expect(shownValues()).toEqual(finalValues)
  })
})
