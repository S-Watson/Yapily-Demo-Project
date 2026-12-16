import { useCallback } from 'react'
import { getAccounts, getTransactions } from '../../api/endpoints'
import type { Account } from '../../api/types'
import { AccountCard } from '../../components/AccountCard/AccountCard'
import { ErrorMessage } from '../../components/ErrorMessage/ErrorMessage'
import { TransactionList } from '../../components/TransactionList/TransactionList'
import { useApi } from '../../hooks/useApi/useApi'
import { useConsent } from '../../hooks/useConsent/useConsent'
import { formatMoney } from '../../utils/formatMoney'
import styles from './OverviewPage.module.scss'

const getTotal = (accounts: Account[]) =>
  accounts.reduce((total, account) => total + account.balance, 0)

export function OverviewPage() {
  const { consentToken } = useConsent()

  const loadAccounts = useCallback((signal: AbortSignal) => getAccounts(consentToken, signal), [consentToken])
  const loadTransactions = useCallback(
    (signal: AbortSignal) => getTransactions('current-account', consentToken, { limit: '5' }, signal),
    [consentToken],
  )

  const { data: accounts, error, isLoading, retry } = useApi(loadAccounts)
  const transactions = useApi(loadTransactions)

  return (
    <section>
      <h1 data-testid="overview-header">Overview</h1>

      {isLoading && <p>Loading accounts...</p>}
      {error && <ErrorMessage error={error} name="accounts" onRetry={retry} />}
      {accounts && (
        <>
          <p className={styles.total}>Total balance: {formatMoney(getTotal(accounts), 'GBP')}</p>
          <div className={styles.accounts}>
            {accounts.map((account) => (
              <AccountCard key={account.id} account={account} />
            ))}
          </div>
        </>
      )}

      <h2 className={styles.heading}>Recent activity: Everyday</h2>
      {transactions.isLoading && <p>Loading transactions...</p>}
      {transactions.error && !error && (
        <ErrorMessage error={transactions.error} name="transactions" onRetry={transactions.retry} />
      )}
      {transactions.data && <TransactionList transactions={transactions.data} />}
    </section>
  )
}
