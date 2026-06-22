import { createContext, useContext, useEffect, useState } from 'react'
import { getDashboard, login as loginApi, logout as logoutApi } from '../api/endpoints'

const AuthContext = createContext(null)
const USER_KEY = 'news_user'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = sessionStorage.getItem(USER_KEY)
    return stored ? JSON.parse(stored) : null
  })
  const [loading, setLoading] = useState(true)

  const checkAuth = async () => {
    try {
      const { data } = await getDashboard()
      if (data.success) {
        const stored = sessionStorage.getItem(USER_KEY)
        setUser(stored ? JSON.parse(stored) : { authenticated: true })
      } else {
        setUser(null)
        sessionStorage.removeItem(USER_KEY)
      }
    } catch {
      setUser(null)
      sessionStorage.removeItem(USER_KEY)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    checkAuth()
  }, [])

  const login = async (credentials) => {
    const { data } = await loginApi(credentials)
    if (data.success) {
      setUser(data.data)
      sessionStorage.setItem(USER_KEY, JSON.stringify(data.data))
      return data
    }
    throw new Error(typeof data.message === 'string' ? data.message : 'Login failed')
  }

  const logout = async () => {
    await logoutApi()
    setUser(null)
    sessionStorage.removeItem(USER_KEY)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, checkAuth, isAdmin: user?.role === 'admin', isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
