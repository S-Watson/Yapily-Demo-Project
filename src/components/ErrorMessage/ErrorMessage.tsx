import { Link } from 'react-router'
import { ApiError } from '../../api/ApiError'

interface ErrorMessageProps {
  error: Error
  name: string
  onRetry: () => void
}

export const ErrorMessage = ({ error, name, onRetry }: ErrorMessageProps) => {
  if (error instanceof ApiError && error.status === 401) {
    return (
      <div role="alert">
        <p>We no longer have access to your bank. Please reconnect to continue.</p>
        <Link to="/connect">Reconnect</Link>
      </div>
    )
  }

  return (
    <div role="alert">
      <p>Sorry, we couldn't load your {name}.</p>
      <button onClick={onRetry}>Try again</button>
    </div>
  )
}
