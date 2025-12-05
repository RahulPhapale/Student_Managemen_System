import React, { createContext, useContext, useEffect, useState } from 'react'
import { lsGet, lsSet } from '../utils/localStorage'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [authUser, setAuthUser] = useState(() => lsGet('authUser'))

  useEffect(() => {
    // keep state in sync if localStorage was modified elsewhere
    const onStorage = (e) => {
      if (e.key === 'authUser') setAuthUser(lsGet('authUser'))
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const login = (user) => {
    lsSet('authUser', user)
    setAuthUser(user)
  }

  const logout = () => {
    try {
      localStorage.removeItem('authUser')
    } catch {}
    setAuthUser(null)
  }

  const isAuthenticated = !!authUser
  const isAdmin = authUser?.role === 'admin'

  return (
    <AuthContext.Provider value={{ authUser, login, logout, isAuthenticated, isAdmin }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)

export default AuthContext
