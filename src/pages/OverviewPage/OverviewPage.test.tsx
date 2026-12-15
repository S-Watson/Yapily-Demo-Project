import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { getAccounts, getTransactions } from '../../api/endpoints'
import { accounts } from '../../mocks/data'
import { OverviewPage } from './OverviewPage'

vi.mock('../../api/endpoints')

describe('OverviewPage', () => {
  beforeEach(() => {
    vi.mocked(getTransactions).mockResolvedValue([])
  })

  it('shows the total balance', async () => {
    vi.mocked(getAccounts).mockResolvedValue(accounts)
    render(<OverviewPage />)

    expect(await screen.findByText('Total balance: £8,199.31')).toBeTruthy()
  })

  it('shows an error when the accounts fail to load', async () => {
    vi.mocked(getAccounts).mockRejectedValue(new Error('Failed'))
    render(<OverviewPage />)

    expect(await screen.findByText("Sorry, we couldn't load your accounts.")).toBeTruthy()
  })
})
