import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { RouterProvider } from 'react-router/dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { getConsent } from '../api/endpoints'
import { ConsentProvider } from '../contexts/ConsentContext/ConsentProvider'
import { router } from './router'

vi.mock('../api/endpoints')

const renderAppAt = async (path: string) => {
  await router.navigate(path)
  render(
    <ConsentProvider>
      <RouterProvider router={router} />
    </ConsentProvider>,
  )
}

describe('router', () => {
  beforeEach(() => {
    sessionStorage.setItem('consentToken', 'abc')
  })

  it.each([
    ['/', 'overview-header'],
    ['/transactions', 'transactions-header'],
    ['/insights', 'insights-header'],
  ])('at %s, renders %s', async (path, testId) => {
    await renderAppAt(path)

    expect(await screen.findByTestId(testId)).toBeTruthy()
  })

  it('redirects an unknown URL to the overview', async () => {
    await renderAppAt('/does-not-exist')

    expect(await screen.findByTestId('overview-header')).toBeTruthy()
  })

  it('changes page when a nav link is clicked', async () => {
    await renderAppAt('/')

    await userEvent.click(screen.getByText('Transactions'))

    expect(await screen.findByTestId('transactions-header')).toBeTruthy()
  })

  it('asks the user to connect a bank when there is no token', async () => {
    sessionStorage.clear()
    await renderAppAt('/')

    expect(await screen.findByTestId('connect-header')).toBeTruthy()
  })

  it('saves the token and shows the overview after the bank approves', async () => {
    sessionStorage.clear()
    vi.mocked(getConsent).mockResolvedValue({
      id: 'clover-bank',
      institutionId: 'clover-bank',
      status: 'AUTHORIZED',
      consentToken: 'new-token',
    })
    await renderAppAt('/callback?consent=clover-bank')

    expect(await screen.findByTestId('overview-header')).toBeTruthy()
    expect(sessionStorage.getItem('consentToken')).toBe('new-token')
  })
})
