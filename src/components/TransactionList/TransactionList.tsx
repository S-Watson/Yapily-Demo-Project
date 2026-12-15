import type { Transaction } from '../../api/types'
import { formatDate } from '../../utils/formatDate'
import { formatMoney } from '../../utils/formatMoney'
import styles from './TransactionList.module.scss'

interface TransactionListProps {
  transactions: Transaction[]
}

export const TransactionList = ({ transactions }: TransactionListProps) => (
  <ul className={styles.list}>
    {transactions.map(({ id, description, date, status, amount, currency }) => (
      <li key={id} className={styles.item}>
        <div>
          <p className={styles.description}>{description}</p>
          <p className={styles.details}>
            {formatDate(date)}
            {status === 'PENDING' && ' · Pending'}
          </p>
        </div>
        <p className={styles.amount}>{formatMoney(amount, currency)}</p>
      </li>
    ))}
  </ul>
)
