import type { Account, Balance, Institution, Transaction } from '../api/types'

export const consentToken = 'demo-consent-token'

export const institutions: Institution[] = [
  {
    id: 'northwind-bank',
    name: 'Northwind Bank',
    countries: [{ displayName: 'United Kingdom', countryCode2: 'GB' }],
    media: [],
    features: ['ACCOUNTS', 'ACCOUNT_BALANCES', 'ACCOUNT_TRANSACTIONS'],
  },
  {
    id: 'harbour-building-society',
    name: 'Harbour Building Society',
    countries: [{ displayName: 'United Kingdom', countryCode2: 'GB' }],
    media: [],
    features: ['ACCOUNTS', 'ACCOUNT_BALANCES', 'ACCOUNT_TRANSACTIONS'],
  },
  {
    id: 'clover-bank',
    name: 'Clover Bank',
    countries: [{ displayName: 'Ireland', countryCode2: 'IE' }],
    media: [],
    features: ['ACCOUNTS', 'ACCOUNT_BALANCES', 'ACCOUNT_TRANSACTIONS'],
  },
]

export const accounts: Account[] = [
  {
    id: 'current-account',
    type: 'CURRENT',
    currency: 'GBP',
    balance: 1799.31,
    nickname: 'Everyday',
    accountNames: [{ name: 'Stephen Watson' }],
    accountIdentifications: [
      { type: 'SORT_CODE', identification: '000000' },
      { type: 'ACCOUNT_NUMBER', identification: '12345678' },
    ],
  },
  {
    id: 'savings-account',
    type: 'SAVINGS',
    currency: 'GBP',
    balance: 6400,
    nickname: 'Rainy day',
    accountNames: [{ name: 'Stephen Watson' }],
    accountIdentifications: [
      { type: 'SORT_CODE', identification: '000000' },
      { type: 'ACCOUNT_NUMBER', identification: '87654321' },
    ],
  },
]

// Keyed by account id
export const balances: Record<string, Balance[]> = {
  'current-account': [
    { type: 'INTERIM_AVAILABLE', balanceAmount: { amount: 1799.31, currency: 'GBP' } },
    { type: 'INTERIM_BOOKED', balanceAmount: { amount: 1842.36, currency: 'GBP' } },
  ],
  'savings-account': [
    { type: 'INTERIM_AVAILABLE', balanceAmount: { amount: 6400, currency: 'GBP' } },
  ],
}

// Keyed by account id, newest first
export const transactions: Record<string, Transaction[]> = {
  'current-account': [
    { id: 'c-21', date: '2026-12-15T08:12:00Z', status: 'PENDING', amount: -4.8, currency: 'GBP', description: 'Corner Cafe' },
    { id: 'c-20', date: '2026-12-14T17:45:00Z', status: 'PENDING', amount: -38.25, currency: 'GBP', description: 'Greenleaf Groceries' },
    { id: 'c-19', date: '2026-12-11T19:30:00Z', status: 'BOOKED', amount: -42.6, currency: 'GBP', description: 'Luna Pizzeria' },
    { id: 'c-18', date: '2026-12-08T07:50:00Z', status: 'BOOKED', amount: -27.4, currency: 'GBP', description: 'City Rail' },
    { id: 'c-17', date: '2026-12-05T12:20:00Z', status: 'BOOKED', amount: -64.15, currency: 'GBP', description: 'Greenleaf Groceries' },
    { id: 'c-16', date: '2026-12-02T09:00:00Z', status: 'BOOKED', amount: -200, currency: 'GBP', description: 'Transfer to Rainy day' },
    { id: 'c-15', date: '2026-12-01T09:00:00Z', status: 'BOOKED', amount: -950, currency: 'GBP', description: 'Rent' },
    { id: 'c-14', date: '2026-11-27T06:00:00Z', status: 'BOOKED', amount: 2450, currency: 'GBP', description: 'Salary' },
    { id: 'c-13', date: '2026-11-21T20:05:00Z', status: 'BOOKED', amount: -10.99, currency: 'GBP', description: 'Streamly Subscription' },
    { id: 'c-12', date: '2026-11-18T18:10:00Z', status: 'BOOKED', amount: -71.3, currency: 'GBP', description: 'Greenleaf Groceries' },
    { id: 'c-11', date: '2026-11-14T10:00:00Z', status: 'BOOKED', amount: -86.4, currency: 'GBP', description: 'Brightspark Energy' },
    { id: 'c-10', date: '2026-11-09T07:50:00Z', status: 'BOOKED', amount: -27.4, currency: 'GBP', description: 'City Rail' },
    { id: 'c-9', date: '2026-11-02T09:00:00Z', status: 'BOOKED', amount: -200, currency: 'GBP', description: 'Transfer to Rainy day' },
    { id: 'c-8', date: '2026-11-01T09:00:00Z', status: 'BOOKED', amount: -950, currency: 'GBP', description: 'Rent' },
    { id: 'c-7', date: '2026-10-28T06:00:00Z', status: 'BOOKED', amount: 2450, currency: 'GBP', description: 'Salary' },
    { id: 'c-6', date: '2026-10-21T20:05:00Z', status: 'BOOKED', amount: -10.99, currency: 'GBP', description: 'Streamly Subscription' },
    { id: 'c-5', date: '2026-10-17T13:15:00Z', status: 'BOOKED', amount: -58.7, currency: 'GBP', description: 'Greenleaf Groceries' },
    { id: 'c-4', date: '2026-10-14T10:00:00Z', status: 'BOOKED', amount: -79.85, currency: 'GBP', description: 'Brightspark Energy' },
    { id: 'c-3', date: '2026-10-10T15:40:00Z', status: 'BOOKED', amount: 35, currency: 'GBP', description: 'Refund from Thread & Co' },
    { id: 'c-2', date: '2026-10-02T09:00:00Z', status: 'BOOKED', amount: -200, currency: 'GBP', description: 'Transfer to Rainy day' },
    { id: 'c-1', date: '2026-10-01T09:00:00Z', status: 'BOOKED', amount: -950, currency: 'GBP', description: 'Rent' },
  ],
  'savings-account': [
    { id: 's-3', date: '2026-12-02T09:00:00Z', status: 'BOOKED', amount: 200, currency: 'GBP', description: 'Transfer from Everyday' },
    { id: 's-2', date: '2026-11-02T09:00:00Z', status: 'BOOKED', amount: 200, currency: 'GBP', description: 'Transfer from Everyday' },
    { id: 's-1', date: '2026-10-02T09:00:00Z', status: 'BOOKED', amount: 200, currency: 'GBP', description: 'Transfer from Everyday' },
  ],
}
