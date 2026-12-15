import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { Transaction } from '../../api/types'
import { TransactionList } from './TransactionList'

const transactions: Transaction[] = [
  { id: '1', date: '2026-12-15T08:12:00Z', status: 'PENDING', amount: -4.8, currency: 'GBP', description: 'Corner Cafe' },
  { id: '2', date: '2026-12-01T09:00:00Z', status: 'BOOKED', amount: -950, currency: 'GBP', description: 'Rent' },
]

describe('TransactionList', () => {
  it('shows the description and amount', () => {
    render(<TransactionList transactions={transactions} />)

    expect(screen.getByText('Corner Cafe')).toBeTruthy()
    expect(screen.getByText('-£4.80')).toBeTruthy()
  })

  it('only marks pending transactions as pending', () => {
    render(<TransactionList transactions={transactions} />)

    expect(screen.getByText('15 Dec 2026 · Pending')).toBeTruthy()
    expect(screen.getByText('1 Dec 2026')).toBeTruthy()
  })
})
