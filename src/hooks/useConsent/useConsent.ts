import { useContext } from 'react'
import { ConsentContext } from '../../contexts/ConsentContext/ConsentContext'

export const useConsent = () => useContext(ConsentContext)