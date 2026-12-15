import type { Account } from '../../api/types'
import { formatMoney } from '../../utils/formatMoney'
import styles from './AccountCard.module.scss'

interface AccountCardProps {
  account: Account
}

export const AccountCard = ({ account }: AccountCardProps) => (
  <article className={styles.card}>
    <h2 className={styles.name}>{account.nickname ?? account.type}</h2>
    <p className={styles.type}>{account.type}</p>
    <p className={styles.balance}>{formatMoney(account.balance, account.currency)}</p>
  </article>
)
