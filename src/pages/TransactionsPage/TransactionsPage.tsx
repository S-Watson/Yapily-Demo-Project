import { useCallback, useState } from 'react'
import { getAccounts, getTransactions } from '../../api/endpoints'
import { ErrorMessage } from '../../components/ErrorMessage/ErrorMessage'
import { TransactionList } from '../../components/TransactionList/TransactionList'
import { useApi } from '../../hooks/useApi/useApi'
import { useConsent } from '../../hooks/useConsent/useConsent'
import styles from './TransactionsPage.module.scss'

export function TransactionsPage() {
  const { consentToken } = useConsent()
  const [accountId, setAccountId] = useState('current-account')
  const [search, setSearch] = useState('')
  const [direction, setDirection] = useState('all')

  const loadAccounts = useCallback((signal: AbortSignal) => getAccounts(consentToken, signal), [consentToken])
  const loadTransactions = useCallback(
    (signal: AbortSignal) => getTransactions(accountId, consentToken, {}, signal),
    [accountId, consentToken],
  )

  const accounts = useApi(loadAccounts)
  const transactions = useApi(loadTransactions)

  const matches = transactions.data?.filter(({ description, amount }) => {
    const matchesSearch = description.toLowerCase().includes(search.toLowerCase())
    const matchesDirection = direction === 'all' || (direction === 'in' ? amount > 0 : amount < 0)

    return matchesSearch && matchesDirection
  })

  return (
    <section>
      <h1 data-testid="transactions-header">Transactions</h1>

      <div className={styles.filters}>
        <label className={styles.filter}>
          Account
          <select value={accountId} onChange={(event) => setAccountId(event.target.value)}>
            {accounts.data?.map((account) => (
              <option key={account.id} value={account.id}>
                {account.nickname ?? account.type}
              </option>
            ))}
          </select>
        </label>

        <label className={styles.filter}>
          Search
          <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} />
        </label>

        <label className={styles.filter}>
          Show
          <select value={direction} onChange={(e) => setDirection(e.target.value)}>
            <option value="all">All</option>
            <option value="in">Money in</option>
            <option value="out">Money out</option>
          </select>
        </label>
      </div>

      {transactions.isLoading && <p>Loading transactions...</p>}
      {transactions.error && (
        <ErrorMessage error={transactions.error} name="transactions" onRetry={transactions.retry} />
      )}
      {matches?.length === 0 && <p>No transactions match your filters.</p>}
      {matches && matches.length > 0 && <TransactionList transactions={matches} />}
    </section>
  )
}
