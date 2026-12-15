import { createBrowserRouter, Navigate } from 'react-router'
import { AppLayout } from './AppLayout'
import { OverviewPage } from '../pages/OverviewPage/OverviewPage'
import { TransactionsPage } from '../pages/TransactionsPage/TransactionsPage'
import { InsightsPage } from '../pages/InsightsPage/InsightsPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <OverviewPage /> },
      { path: 'transactions', element: <TransactionsPage /> },
      { path: 'insights', element: <InsightsPage /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
])
