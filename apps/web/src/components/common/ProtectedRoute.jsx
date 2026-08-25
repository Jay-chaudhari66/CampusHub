import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../store/AuthContext'

function ProtectedRoute({
  children,
  allowedRoles,
}) {
  const location = useLocation()

  const {
    user,
    isAuthenticated,
    loading,
  } = useAuth()

  console.log('PROTECTED ROUTE')
  console.log('USER:', user)
  console.log('ROLE:', user?.role)
  console.log('AUTHENTICATED:', isAuthenticated)
  console.log('LOADING:', loading)
  console.log('ALLOWED ROLES:', allowedRoles)

  // Wait until authentication state is loaded
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-950">
        <div className="size-8 animate-spin rounded-full border-2 border-zinc-700 border-t-indigo-500" />
      </div>
    )
  }

  // User is not logged in
  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: location,
        }}
      />
    )
  }

  const userRole = user?.role

  // Route does not specify allowed roles
  if (
    !allowedRoles ||
    allowedRoles.length === 0
  ) {
    return children
  }

  // User role is not allowed
  if (!allowedRoles.includes(userRole)) {

    if (userRole === 'student') {
      return (
        <Navigate
          to="/student/dashboard"
          replace
        />
      )
    }

    if (userRole === 'faculty') {
      return (
        <Navigate
          to="/faculty/dashboard"
          replace
        />
      )
    }

    if (userRole === 'super_admin') {
      return (
        <Navigate
          to="/admin/dashboard"
          replace
        />
      )
    }

    return (
      <Navigate
        to="/login"
        replace
      />
    )
  }

  return children
}

export default ProtectedRoute