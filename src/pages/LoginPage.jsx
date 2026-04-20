import { Link, useLocation, useNavigate } from 'react-router-dom'
import AuthForm from '../components/AuthForm'
import { useAuth } from '../hooks/useAuth'

function LoginPage() {
  const { loginWithEmail } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const redirectTarget = location.state?.from?.pathname || '/dashboard'

  const handleLogin = async (email, password) => {
    await loginWithEmail(email, password)
    navigate(redirectTarget, { replace: true })
  }

  return (
    <div className="auth-page">
      <AuthForm
        title="Welcome Back"
        submitLabel="Login"
        onSubmit={handleLogin}
        footer={
          <p>
            New user? <Link to="/signup">Create an account</Link>
          </p>
        }
      />
    </div>
  )
}

export default LoginPage
