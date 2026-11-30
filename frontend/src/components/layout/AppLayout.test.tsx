import { fireEvent, render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { describe, expect, it } from 'vitest'
import AppLayout from './AppLayout'

function renderLayout() {
  const router = createMemoryRouter([{ element: <AppLayout />, children: [{ index: true, element: <p>Home page</p> }] }])
  render(<RouterProvider router={router} />)
}

describe('AppLayout', () => {
  it('renders the page inside the layout', () => {
    renderLayout()

    expect(screen.getByText('Home page')).toBeTruthy()
    expect(screen.getByRole('link', { name: 'Dashboard' })).toBeTruthy()
  })

  it('opens the mobile menu and closes it with Escape', () => {
    renderLayout()
    const toggle = screen.getByRole('button', { name: 'Open menu' })

    fireEvent.click(toggle)
    expect(toggle.getAttribute('aria-expanded')).toBe('true')

    fireEvent.keyDown(window, { key: 'Escape' })
    expect(toggle.getAttribute('aria-expanded')).toBe('false')
  })

  it('closes the mobile menu when a link is chosen', () => {
    renderLayout()
    const toggle = screen.getByRole('button', { name: 'Open menu' })

    fireEvent.click(toggle)
    fireEvent.click(screen.getByRole('link', { name: 'Dashboard' }))

    expect(toggle.getAttribute('aria-expanded')).toBe('false')
  })
})
