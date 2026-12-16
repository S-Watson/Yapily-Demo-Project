import { useState } from 'react'
import { createAccountAuthRequest } from '../../api/endpoints'

export const useConnectBank = () => {
  const [connectFailed, setConnectFailed] = useState(false)

  const connect = async (institutionId: string) => {
    setConnectFailed(false)

    try {
      const consent = await createAccountAuthRequest(institutionId, `${window.location.origin}/callback`)
      if (consent.authorisationUrl) window.location.assign(consent.authorisationUrl)
    } catch {
      setConnectFailed(true)
    }
  }

  return { connect, connectFailed }
}
