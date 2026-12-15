import { NavLink, Outlet } from 'react-router'
import styles from './AppLayout.module.scss'

const NAV_ITEMS = [
  { to: '/', label: 'Overview' },
  { to: '/transactions', label: 'Transactions' },
  { to: '/insights', label: 'Insights' },
]

export function AppLayout() {
  return (
    <div className={styles.layout}>
      <header className={styles.sidebar}>
        <span className={styles.title}>Yapily Demo Project</span>
        <nav aria-label="Main">
          <ul className={styles.navList}>
            {NAV_ITEMS.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) => (isActive ? `${styles.navLink} ${styles.active}` : styles.navLink)}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  )
}
