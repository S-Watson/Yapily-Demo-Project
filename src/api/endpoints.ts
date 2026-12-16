import { request } from './client'
import type { Account, Balance, Consent, Institution, Transaction } from './types'

export const getInstitutions = (signal?: AbortSignal) => 
  request<Institution[]>('/institutions', { signal })

export const getAccounts = (consentToken: string | null, signal?: AbortSignal) =>
  request<Account[]>('/accounts', { consentToken, signal })

export const createAccountAuthRequest = (institutionId: string, callback: string) =>
  request<Consent>('/account-auth-requests', {
    method: 'POST',
    body: { institutionId, callback },
  })

export const getConsent = (consentId: string, signal?: AbortSignal) => 
  request<Consent>(`/consents/${consentId}`, { signal })

export const getBalances = (accountId: string, consentToken: string | null, signal?: AbortSignal) => 
  request<Balance[]>(`/accounts/${accountId}/balances`, { consentToken, signal })

export const getTransactions = (accountId: string, consentToken: string | null, query?: Record<string, string>, signal?: AbortSignal) => 
  request<Transaction[]>(`/accounts/${accountId}/transactions`, { consentToken, query, signal })