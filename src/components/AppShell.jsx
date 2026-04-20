import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useTheme } from '../context/ThemeContext'

function AppShell({ children }) {
  const { user, logoutUser } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logoutUser()
    navigate('/login')
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-copy">
          <span className="header-badge">Consistency Engine</span>
          <h1>Habit Tracker with Insights</h1>
          <p>Build consistency with measurable progress.</p>
        </div>
        <div className="header-actions">
          <button onClick={toggleTheme} className="button-secondary" aria-label="Toggle Theme">
            {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
          </button>
          <span className="user-email">{user?.email}</span>
          <button onClick={handleLogout} className="button-secondary">
            Logout
          </button>
        </div>
      </header>
      <main>{children}</main>
    </div>
  )
}

export default AppShell
