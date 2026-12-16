import { useEffect, useState, type ReactNode } from 'react'
import { ConsentContext } from './ConsentContext'

export const ConsentProvider = ({ children  }: { children: ReactNode }) => {
  const [consentToken, setConsentToken] = useState(() => sessionStorage.getItem('consentToken'))

  useEffect(() => {
    if (consentToken) sessionStorage.setItem('consentToken', consentToken)
  }, [consentToken])

  return (
    <ConsentContext.Provider value={{ consentToken, setConsentToken }}>
      {children}
    </ConsentContext.Provider>
  )
}