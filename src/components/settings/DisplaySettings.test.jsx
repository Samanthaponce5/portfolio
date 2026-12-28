import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
import { displaySettings as copy } from '../../content/content'
import { applySettings, DEFAULT_SETTINGS, getAppliedSettings } from '../../utils/displaySettings'
import { ThemeToggle } from '../layout/ThemeToggle'
import { DisplaySettings } from './DisplaySettings'

const html = document.documentElement

afterEach(() => applySettings(DEFAULT_SETTINGS))

describe('Display settings', () => {
  it('applies the chosen options to the page and remembers them', async () => {
    const user = userEvent.setup()
    render(<DisplaySettings />)

    await user.click(screen.getByRole('button', { name: copy.title }))
    const dialog = screen.getByRole('dialog', { name: copy.title })
    expect(dialog).toBeInTheDocument()

    await user.click(screen.getByRole('radio', { name: 'Large' }))
    await user.click(screen.getByRole('radio', { name: 'High' }))
    // A choice is only a draft until Apply.
    expect(html.dataset.textSize).toBeUndefined()

    await user.click(screen.getByRole('button', { name: copy.apply }))

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(html.dataset.textSize).toBe('large')
    expect(html.dataset.contrast).toBe('high')
    expect(getAppliedSettings()).toMatchObject({ textSize: 'large', contrast: 'high' })
    expect(JSON.parse(window.localStorage.getItem('display-settings'))).toMatchObject({ textSize: 'large', contrast: 'high' })
    expect(screen.getByRole('status')).toHaveTextContent(copy.applied)
  })

  it('discards choices when closed without applying', async () => {
    const user = userEvent.setup()
    render(<DisplaySettings />)

    await user.click(screen.getByRole('button', { name: copy.title }))
    await user.click(screen.getByRole('radio', { name: 'Reduced' }))
    await user.click(screen.getByRole('button', { name: copy.close }))

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(html.dataset.motion).toBeUndefined()
    expect(getAppliedSettings().motion).toBe('system')
  })

  it('switches between the dark and light themes', async () => {
    const user = userEvent.setup()
    render(<ThemeToggle />)

    await user.click(screen.getByRole('button', { name: /light/i }))
    expect(html.dataset.theme).toBe('light')
    expect(getAppliedSettings().appearance).toBe('light')

    await user.click(screen.getByRole('button', { name: /dark/i }))
    expect(html.dataset.theme).toBeUndefined()
    expect(getAppliedSettings().appearance).toBe('dark')
  })
})
