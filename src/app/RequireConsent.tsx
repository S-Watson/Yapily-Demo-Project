import { Navigate, Outlet } from 'react-router'
import { useConsent } from '../hooks/useConsent/useConsent'

export const RequireConsent = () => {
  const { consentToken } = useConsent()

  return consentToken ? <Outlet /> : <Navigate to="/connect" replace />
}
