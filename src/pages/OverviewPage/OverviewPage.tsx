import { useCallback } from 'react'
import { getAccounts } from '../../api/endpoints'
import type { Account } from '../../api/types'
import { AccountCard } from '../../components/AccountCard/AccountCard'
import { useApi } from '../../hooks/useApi'
import { consentToken } from '../../mocks/data'
import { formatMoney } from '../../utils/formatMoney'
import styles from './OverviewPage.module.scss'

const getTotal = (accounts: Account[]) =>
  accounts.reduce((total, account) => total + account.balance, 0)

export function OverviewPage() {
  const loadAccounts = useCallback((signal: AbortSignal) => getAccounts(consentToken, signal), [])
  const { data: accounts, error, isLoading } = useApi(loadAccounts)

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
    </section>
  )
}
