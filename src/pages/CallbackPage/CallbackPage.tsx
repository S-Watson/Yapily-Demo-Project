import { useCallback, useEffect } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { getConsent } from '../../api/endpoints'
import { useApi } from '../../hooks/useApi/useApi'
import { useConsent } from '../../hooks/useConsent/useConsent'

export const CallbackPage = () => {
  const [searchParams] = useSearchParams()
  const consentId = searchParams.get('consent') ?? ''
  const { setConsentToken } = useConsent()
  const navigate = useNavigate()

  const loadConsent = useCallback((signal: AbortSignal) => getConsent(consentId, signal), [consentId])
  const { data: consent, error } = useApi(loadConsent)

  useEffect(() => {
    if (!consent?.consentToken) return

    setConsentToken(consent.consentToken)
    navigate('/', { replace: true })
  }, [consent, setConsentToken, navigate])

  const hasFailed = error || (consent && !consent.consentToken)

  return (
    <section>
      <h1 data-testid="callback-header">Connecting your bank</h1>

      {hasFailed ? (
        <p>
          Sorry, your bank wasn't connected. <Link to="/connect">Try again</Link>
        </p>
      ) : (
        <p>Just a moment...</p>
      )}
    </section>
  )
}
