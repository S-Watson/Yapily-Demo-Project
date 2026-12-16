import { useEffect, useState } from 'react'

export const useApi = <T>(load: (signal: AbortSignal) => Promise<T>) => {
  const [data, setData] = useState<T | null>(null)
  const [error, setError] = useState<Error | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [attempt, setAttempt] = useState(1)

  useEffect(() => {
    const controller = new AbortController()

    const loadData = async () => {
      setIsLoading(true)
      setData(null)
      setError(null)

      try {
        const result = await load(controller.signal)
        setData(result)
      } catch (error) {
        if (controller.signal.aborted) return
        setError(error as Error)
      }

      setIsLoading(false)
    }

    loadData()

    return () => controller.abort()
  }, [load, attempt])

  const retry = () => setAttempt(attempt + 1)

  return { data, error, isLoading, retry }
}
