import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'

type Role = 'user' | 'editor' | 'admin'

type Props = {
  roles?: Role[]
  children: React.ReactNode
}

export const ProtectedRoute: React.FC<Props> = ({ roles, children }) => {
  const { user } = useAuth()
  const location = useLocation()

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  const role = (user.role as Role | undefined) ?? 'user'
  if (roles && !roles.includes(role)) {
    return <Navigate to="/" replace />
  }

  return <>{children}</>
}
