import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Page Not Found</h2>
        <p>The page you requested does not exist.</p>
        <Link to="/dashboard">Go to dashboard</Link>
      </div>
    </div>
  )
}

export default NotFoundPage
