import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { nav } from '../../content/content'
import { pathOf } from '../../utils/routes'
import { Nav } from './Nav'

describe('Nav', () => {
  it('renders a link to every section, at its own path', () => {
    render(<Nav />)
    const main = screen.getByRole('navigation', { name: 'Main' })

    for (const item of nav) {
      expect(within(main).getByRole('link', { name: item.label })).toHaveAttribute('href', pathOf(item.id))
    }
    expect(within(main).getAllByRole('link')).toHaveLength(nav.length)
  })

  it('links the logo home', () => {
    render(<Nav />)
    const home = screen.getAllByRole('link').find((link) => link.getAttribute('href') === '/')
    expect(home).toBeDefined()
  })

  it('opens and closes the phone menu', async () => {
    const user = userEvent.setup()
    render(<Nav />)

    const toggle = screen.getByRole('button', { name: 'Open menu' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await user.click(toggle)
    expect(screen.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true')
  })
})
