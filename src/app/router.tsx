import { createBrowserRouter, Navigate } from 'react-router'
import { AppLayout } from './AppLayout'
import { RequireConsent } from './RequireConsent'
import { OverviewPage } from '../pages/OverviewPage/OverviewPage'
import { TransactionsPage } from '../pages/TransactionsPage/TransactionsPage'
import { InsightsPage } from '../pages/InsightsPage/InsightsPage'
import { ConnectPage } from '../pages/ConnectPage/ConnectPage'
import { CallbackPage } from '../pages/CallbackPage/CallbackPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        element: <RequireConsent />,
        children: [
          { index: true, element: <OverviewPage /> },
          { path: 'transactions', element: <TransactionsPage /> },
          { path: 'insights', element: <InsightsPage /> },
        ],
      },
      { path: 'connect', element: <ConnectPage /> },
      { path: 'callback', element: <CallbackPage /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
])
