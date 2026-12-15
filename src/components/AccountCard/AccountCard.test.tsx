import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { accounts } from '../../mocks/data'
import { AccountCard } from './AccountCard'

describe('AccountCard', () => {
  it('shows the account name and balance', () => {
    render(<AccountCard account={accounts[0]} />)

    expect(screen.getByText('Everyday')).toBeTruthy()
    expect(screen.getByText('£1,799.31')).toBeTruthy()
  })
})
