import { useState } from 'react'

function AuthForm({ title, submitLabel, onSubmit, footer }) {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)
    try {
      await onSubmit(formData.email, formData.password)
    } catch (submitError) {
      setError(submitError.message || 'Authentication failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-card">
      <span className="auth-badge">Welcome</span>
      <h2>{title}</h2>
      <form onSubmit={handleSubmit} className="auth-form">
        <label>
          Email
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Password
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            minLength={6}
            required
          />
        </label>
        {error ? <p className="error-text">{error}</p> : null}
        <button disabled={loading}>{loading ? 'Please wait...' : submitLabel}</button>
      </form>
      {footer}
    </div>
  )
}

export default AuthForm
