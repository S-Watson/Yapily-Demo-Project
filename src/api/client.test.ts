import { describe, expect, it, vi } from 'vitest'
import { request } from './client'

const mockFetch = (status: number, body: unknown) => {
  const response = new Response(JSON.stringify(body), { status })
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(response))
}

describe('request', () => {
  it('returns the data from the response', async () => {
    mockFetch(200, { meta: { tracingId: '123' }, data: ['account'] })

    const data = await request('/accounts')

    expect(data).toEqual(['account'])
  })

  it('sends the Consent header when given a token', async () => {
    mockFetch(200, { data: [] })

    await request('/accounts', { consentToken: 'abc' })

    expect(fetch).toHaveBeenCalledWith(
      '/api/accounts',
      expect.objectContaining({ headers: { Consent: 'abc' } }),
    )
  })

  it('adds the query to the URL', async () => {
    mockFetch(200, { data: [] })

    await request('/accounts', { query: { search: 'abc' } })

    expect(fetch).toHaveBeenCalledWith('/api/accounts?search=abc', expect.anything())
  })

  it('throws an ApiError when the response is not ok', async () => {
    mockFetch(401, {})

    await expect(request('/accounts')).rejects.toMatchObject({ name: 'ApiError', status: 401 })
  })
})
