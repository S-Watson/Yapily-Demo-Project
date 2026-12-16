import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router/dom'
import { router } from './app/router'
import { worker } from './mocks/browser'
import './styles/global.scss'
import { ConsentProvider } from './contexts/ConsentContext/ConsentProvider'

// Wait for the mock API, so the first requests don't go out before it's ready
await worker.start()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ConsentProvider>
      <RouterProvider router={router} />
    </ConsentProvider>
  </StrictMode>,
)
