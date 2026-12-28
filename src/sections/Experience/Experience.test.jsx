import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { experience } from '../../content/content'
import { Experience } from './Experience'

describe('Experience section', () => {
  it('renders its heading and labels the section with it', () => {
    render(<Experience />)
    const heading = screen.getByRole('heading', { level: 2, name: experience.title })
    expect(screen.getByRole('region', { name: experience.title })).toContainElement(heading)
  })

  it('lists every role in order', () => {
    render(<Experience />)
    const roles = screen.getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent)
    expect(roles).toEqual(experience.stages.map((stage) => stage.title))
  })
})
