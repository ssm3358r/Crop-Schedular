import { Navigate, Outlet, useLocation } from 'react-router-dom'

function ProtectedRoute() {
  const location = useLocation()
  const token = localStorage.getItem('token')

  // Temporary phase-one guard; real auth can replace this without changing routes.
  if (!token) {
    return <Navigate to="/" replace state={{ from: location }} />
  }

  return <Outlet />
}

export default ProtectedRoute
