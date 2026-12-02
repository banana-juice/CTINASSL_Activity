import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { getUser } from '../auth/session.js'

// Sends signed-out visitors to the login page, then back to where they were going
export default function RequireAuth() {
  const location = useLocation()
  if (!getUser()) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  return <Outlet />
}
