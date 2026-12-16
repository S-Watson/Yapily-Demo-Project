import { ApiError } from './ApiError'
import type { ApiResponse } from './types'

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE',
  query?: Record<string, string>,
  body?: unknown,
  consentToken?: string | null,
  signal?: AbortSignal
}

export const request = async <T>(path: string, options: RequestOptions = {}): Promise<T> => {
  const headers: Record<string, string> = {}
  if (options.consentToken) headers.Consent = options.consentToken
  if (options.body) headers['Content-Type'] = 'application/json'
  const query = options.query ? `?${new URLSearchParams(options.query)}` : ''

  const response = await fetch(`/api${path}${query}`, {
    method: options.method,
    headers,
    signal: options.signal,
    body: JSON.stringify(options.body)
  })

  if (!response.ok) throw new ApiError('Request failed', response.status)

  const json: ApiResponse<T> = await response.json()
  return json.data
}
