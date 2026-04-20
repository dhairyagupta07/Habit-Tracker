import { useEffect, useMemo, useState } from 'react'
import {
  loginWithEmail,
  logoutUser,
  signupWithEmail,
  subscribeToAuthChanges,
} from '../services/authService'
import { AuthContext } from './authContext'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loadingAuth, setLoadingAuth] = useState(true)

  useEffect(() => {
    const unsubscribe = subscribeToAuthChanges((authUser) => {
      setUser(authUser)
      setLoadingAuth(false)
    })

    return () => unsubscribe()
  }, [])

  const value = useMemo(
    () => ({
      user,
      loadingAuth,
      loginWithEmail,
      signupWithEmail,
      logoutUser,
    }),
    [user, loadingAuth],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
