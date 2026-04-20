import { Link, useNavigate } from 'react-router-dom'
import AuthForm from '../components/AuthForm'
import { useAuth } from '../hooks/useAuth'

function SignupPage() {
  const { signupWithEmail } = useAuth()
  const navigate = useNavigate()

  const handleSignup = async (email, password) => {
    await signupWithEmail(email, password)
    navigate('/dashboard', { replace: true })
  }

  return (
    <div className="auth-page">
      <AuthForm
        title="Create Account"
        submitLabel="Sign up"
        onSubmit={handleSignup}
        footer={
          <p>
            Already have an account? <Link to="/login">Login</Link>
          </p>
        }
      />
    </div>
  )
}

export default SignupPage
