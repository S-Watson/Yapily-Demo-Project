import { createContext } from 'react'

interface ConsentContextValue {
  consentToken: string | null
  setConsentToken: (token: string) => void
}

export const ConsentContext = createContext<ConsentContextValue>({
  consentToken: null,
  setConsentToken: () => {},
})