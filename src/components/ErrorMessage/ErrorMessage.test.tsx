import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import { ApiError } from '../../api/ApiError'
import { ErrorMessage } from './ErrorMessage'

describe('ErrorMessage', () => {
  it('asks the user to reconnect on a 401', () => {
    render(
      <MemoryRouter>
        <ErrorMessage error={new ApiError('Failed', 401)} name="accounts" onRetry={vi.fn()} />
      </MemoryRouter>,
    )

    expect(screen.getByText('Reconnect')).toBeTruthy()
  })

  it('lets the user try again on any other error', async () => {
    const onRetry = vi.fn()
    render(<ErrorMessage error={new ApiError('Failed', 500)} name="accounts" onRetry={onRetry} />)

    await userEvent.click(screen.getByText('Try again'))

    expect(onRetry).toHaveBeenCalled()
  })
})
