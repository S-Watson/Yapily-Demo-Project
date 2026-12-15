import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { RouterProvider } from 'react-router/dom'
import { describe, expect, it } from 'vitest'
import { router } from './router'

const renderAppAt = async (path: string) => {
  render(<RouterProvider router={router} />)
  await act(() => router.navigate(path))
}

describe('router', () => {
  it.each([
    ['/', 'overview-header'],
    ['/transactions', 'transactions-header'],
    ['/insights', 'insights-header'],
  ])('at %s, renders %s', async (path, testId) => {
    await renderAppAt(path)

    expect(screen.getByTestId(testId)).toBeTruthy()
  })

  it('redirects an unknown URL to the overview', async () => {
    await renderAppAt('/does-not-exist')

    expect(screen.getByTestId('overview-header')).toBeTruthy()
  })

  it('changes page when a nav link is clicked', async () => {
    await renderAppAt('/')

    await userEvent.click(screen.getByText('Transactions'))

    expect(screen.getByTestId('transactions-header')).toBeTruthy()
  })
})
