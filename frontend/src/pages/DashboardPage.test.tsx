import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import DashboardPage from './DashboardPage'

describe('DashboardPage', () => {
  it('shows connected when the health check passes', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true }))
    render(<DashboardPage />)

    expect(await screen.findByText(/Connected to the server/)).toBeTruthy()
  })

  it('shows a clear message when the server is down', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')))
    render(<DashboardPage />)

    expect(await screen.findByText(/Can't reach the server/)).toBeTruthy()
  })
})
