import { renderHook, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { useApi } from './useApi'

describe('useApi', () => {
  it('loads the data', async () => {
    const load = vi.fn().mockResolvedValue('accounts')
    const { result } = renderHook(() => useApi(load))

    expect(result.current.isLoading).toBe(true)

    await waitFor(() => expect(result.current.isLoading).toBe(false))
    expect(result.current.data).toBe('accounts')
  })

  it('returns the error when loading fails', async () => {
    const load = vi.fn().mockRejectedValue(new Error('Failed'))
    const { result } = renderHook(() => useApi(load))

    await waitFor(() => expect(result.current.isLoading).toBe(false))
    expect(result.current.error?.message).toBe('Failed')
  })

  it('cancels the request when the component is removed', () => {
    const load = vi.fn().mockResolvedValue('accounts')
    const { unmount } = renderHook(() => useApi(load))

    unmount()

    expect(load.mock.calls[0][0].aborted).toBe(true)
  })
})
