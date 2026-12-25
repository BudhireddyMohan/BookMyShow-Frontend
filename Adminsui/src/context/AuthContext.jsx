import { createContext, useContext, useMemo, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => {
    try { return JSON.parse(localStorage.getItem('cinebook_admin_session')) } catch { return null }
  })

  const login = (response) => {
    const next = {
      token: response?.accesToken,
      tokenType: response?.tokentype || 'Bearer',
      user: response?.userdto,
    }
    localStorage.setItem('cinebook_admin_session', JSON.stringify(next))
    setSession(next)
  }

  const logout = () => {
    localStorage.removeItem('cinebook_admin_session')
    setSession(null)
  }

  const value = useMemo(() => ({ session, login, logout }), [session])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
