export type ApiResponse<T> = {
  meta: { tracingId: string }
  data: T
}

export type Institution = {
  id: string,
  name: string,
  countries: { displayName: string, countryCode2: string }[],
  media: { source: string, type: string }[],
  features: string[]
}

export type Account = {
  id: string,
  type: string,
  currency: string,
  balance: number,
  nickname?: string,
  accountNames: { name: string }[],
  accountIdentifications: { type: string, identification: string }[]
}

export type Transaction = {
  id: string,
  date: string,
  status: 'BOOKED' | 'PENDING',
  amount: number,
  currency: string,
  description: string
}

export type Balance = {
  type: string,
  balanceAmount: { 
    amount: number,
    currency: string
  }
}

export type Consent = {
  id: string,
  institutionId: string,
  status: 'AWAITING_AUTHORIZATION' | 'AUTHORIZED' | 'REJECTED' | 'REVOKED' | 'EXPIRED',
  authorisationUrl?: string,
  consentToken?: string
}