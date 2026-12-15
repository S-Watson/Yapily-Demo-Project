import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { getAccounts, getTransactions } from '../../api/endpoints'
import { accounts, transactions } from '../../mocks/data'
import { TransactionsPage } from './TransactionsPage'

vi.mock('../../api/endpoints')

describe('TransactionsPage', () => {
  beforeEach(() => {
    vi.mocked(getAccounts).mockResolvedValue(accounts)
    vi.mocked(getTransactions).mockImplementation(async (accountId) => transactions[accountId])
  })

  it('filters by search', async () => {
    render(<TransactionsPage />)
    expect(await screen.findByText('Corner Cafe')).toBeTruthy()

    await userEvent.type(screen.getByLabelText('Search'), 'pizz')

    expect(screen.getByText('Luna Pizzeria')).toBeTruthy()
    expect(screen.queryByText('Corner Cafe')).toBeNull()
  })

  it('filters by money in', async () => {
    render(<TransactionsPage />)
    expect(await screen.findByText('Corner Cafe')).toBeTruthy()

    await userEvent.selectOptions(screen.getByLabelText('Show'), 'Money in')

    expect(screen.getByText('Refund from Thread & Co')).toBeTruthy()
    expect(screen.queryByText('Corner Cafe')).toBeNull()
  })

  it('shows a message when nothing matches', async () => {
    render(<TransactionsPage />)
    expect(await screen.findByText('Corner Cafe')).toBeTruthy()

    await userEvent.type(screen.getByLabelText('Search'), 'zzz')

    expect(screen.getByText('No transactions match your filters.')).toBeTruthy()
  })

  it('loads the chosen account', async () => {
    render(<TransactionsPage />)
    expect(await screen.findByText('Corner Cafe')).toBeTruthy()

    await userEvent.selectOptions(screen.getByLabelText('Account'), 'Rainy day')

    expect(await screen.findAllByText('Transfer from Everyday')).toHaveLength(3)
    expect(screen.queryByText('Corner Cafe')).toBeNull()
  })
})
