import { http, HttpResponse } from 'msw/http'
import { accounts, balances, consentToken, institutions, transactions } from './data'

const success = (data: unknown) => HttpResponse.json({ meta: { tracingId: 'demo' }, data })

const unauthorised = () => HttpResponse.json({ error: { message: 'Consent is missing or invalid' } }, { status: 401 })

const hasConsent = (request: Request) => request.headers.get('Consent') === consentToken

export const handlers = [
  http.get('/api/institutions', () => success(institutions)),

  http.get('/api/accounts', ({ request }) => {
    if (!hasConsent(request)) return unauthorised()

    return success(accounts)
  }),

  http.get<{ id: string }>('/api/accounts/:id/balances', ({ request, params }) => {
    if (!hasConsent(request)) return unauthorised()

    return success(balances[params.id])
  }),

  http.get<{ id: string }>('/api/accounts/:id/transactions', ({ request, params }) => {
    if (!hasConsent(request)) return unauthorised()

    const query = new URL(request.url).searchParams
    const from = query.get('from')
    const before = query.get('before')
    const limit = query.get('limit')

    const matches = transactions[params.id].filter(
      ({ date }) => (!from || date >= from) && (!before || date < before),
    )

    return success(matches.slice(0, limit ? Number(limit) : undefined))
  }),

  // The bank's id doubles as the consent id, so the mock doesn't have to remember anything
  http.post('/api/account-auth-requests', async ({ request }) => {
    const { institutionId, callback } = (await request.json()) as { institutionId: string, callback: string }

    return success({
      id: institutionId,
      institutionId,
      status: 'AWAITING_AUTHORIZATION',
      authorisationUrl: `${callback}?consent=${institutionId}`,
    })
  }),

  http.get<{ id: string }>('/api/consents/:id', ({ params }) => {
    return success({ id: params.id, institutionId: params.id, status: 'AUTHORIZED', consentToken })
  }),
]
