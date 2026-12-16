import { useCallback } from 'react'
import { getAccounts, getTransactions } from '../../api/endpoints'
import type { Account } from '../../api/types'
import { AccountCard } from '../../components/AccountCard/AccountCard'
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

  const { data: accounts, error, isLoading } = useApi(loadAccounts)
  const transactions = useApi(loadTransactions)

  return (
    <section>
      <h1 data-testid="overview-header">Overview</h1>

      {isLoading && <p>Loading accounts...</p>}
      {error && <p>Sorry, we couldn't load your accounts.</p>}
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
      {transactions.error && <p>Sorry, we couldn't load your transactions.</p>}
      {transactions.data && <TransactionList transactions={transactions.data} />}
    </section>
  )
}
