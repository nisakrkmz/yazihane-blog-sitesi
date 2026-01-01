import { useState, useEffect } from 'react'
import { authService, type LoginPayload, type RegisterPayload } from '../services/auth'
import type { User } from '../types'

export function useAuth() {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('user')
    return saved ? JSON.parse(saved) : null
  })
  const [loading, setLoading] = useState(true) // Start loading by default to check session

  useEffect(() => {
    const checkSession = async () => {
      try {
        const user = await authService.me()
        setUser(user)
        localStorage.setItem('user', JSON.stringify(user))
      } catch (error) {
        setUser(null)
        localStorage.removeItem('user')
      } finally {
        setLoading(false)
      }
    }
    checkSession()
  }, [])

  // Heartbeat for Online Status
  useEffect(() => {
    if (!user) return;

    const interval = setInterval(() => {
      authService.ping().catch(() => { });
    }, 30000); // 30 seconds

    return () => clearInterval(interval);
  }, [user]);

  const login = async (email: string, password: string, rememberMe: boolean) => {
    setLoading(true)
    try {
      const payload: LoginPayload = { email, password, rememberMe }
      const { user: loggedInUser, message } = await authService.login(payload)

      // We no longer store the token. Result includes user info.
      localStorage.setItem('user', JSON.stringify(loggedInUser))

      setUser(loggedInUser)
      return { user: loggedInUser, message: message || 'Giriş başarılı' }
    } catch (error) {
      throw error
    } finally {
      setLoading(false)
    }
  }

  const register = async (data: RegisterPayload & { newsletter: boolean }) => {
    setLoading(true)
    try {
      const { user: createdUser, message } = await authService.register(data)

      localStorage.setItem('user', JSON.stringify(createdUser))

      setUser(createdUser)
      // if (data.newsletter) console.log('Subscribed to newsletter!')
      return message || 'Kayıt başarılı'
    } catch (error) {
      throw error
    } finally {
      setLoading(false)
    }
  }

  const logout = async () => {
    try {
      await authService.logout()
    } catch (err) {
      // ignore error
    }
    setUser(null)
    localStorage.removeItem('user')
  }

  return { user, login, logout, register, loading, isLoading: loading }
}
