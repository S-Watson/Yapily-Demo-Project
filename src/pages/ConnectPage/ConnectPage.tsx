import { getInstitutions } from '../../api/endpoints'
import { useApi } from '../../hooks/useApi/useApi'
import { useConnectBank } from '../../hooks/useConnectBank/useConnectBank'
import styles from './ConnectPage.module.scss'

export const ConnectPage = () => {
  const { data: institutions, error, isLoading } = useApi(getInstitutions)
  const { connect, connectFailed } = useConnectBank()

  return (
    <section>
      <h1 data-testid="connect-header">Connect a bank</h1>
      <p>Choose your bank. You'll approve access there, then come back here.</p>

      {isLoading && <p>Loading banks...</p>}
      {error && <p>Sorry, we couldn't load the banks.</p>}
      {connectFailed && <p>Sorry, we couldn't connect to that bank. Please try again.</p>}
      <div className={styles.banks}>
        {institutions?.map(({ id, name }) => (
          <button key={id} className={styles.bank} onClick={() => connect(id)}>
            {name}
          </button>
        ))}
      </div>
    </section>
  )
}
