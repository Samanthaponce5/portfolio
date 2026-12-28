import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { hero } from '../../content/content'
import { Hero } from './Hero'

describe('Hero', () => {
  it('names Samantha in full as the page heading', () => {
    render(<Hero />)
    expect(screen.getByRole('heading', { level: 1, name: hero.fullName })).toHaveTextContent(`${hero.fullName} ${hero.title}`)
  })

  it('shows the role and the pitch line', () => {
    render(<Hero />)
    expect(screen.getByText(hero.role)).toBeInTheDocument()
    expect(screen.getByText(hero.tagline)).toBeInTheDocument()
  })

  it('sends the main button to the Experience section', () => {
    render(<Hero />)
    expect(screen.getByRole('link', { name: hero.primaryAction.label })).toHaveAttribute('href', '/experience')
  })
})
