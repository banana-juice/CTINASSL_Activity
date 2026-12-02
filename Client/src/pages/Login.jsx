import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { login } from '../api/auth.js'
import { saveUser } from '../auth/session.js'
import StaffPortalCard from '../components/StaffPortalCard.jsx'

function EyeIcon({ off }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12Z" />
      <circle cx="12" cy="12" r="3" />
      {off && <path d="M3 3l18 18" />}
    </svg>
  )
}

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const [staffId, setStaffId] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!staffId.trim() || !password) {
      setError('Enter your Staff ID and password.')
      return
    }
    setSubmitting(true)
    setError('')
    try {
      const user = await login(staffId.trim(), password)
      saveUser(user)
      navigate(location.state?.from || '/dashboard', { replace: true })
    } catch (err) {
      setError(err.message)
      setSubmitting(false)
    }
  }

  return (
    <StaffPortalCard subtitle="Sign in with your Staff ID">
      <form className="portal__form" onSubmit={handleSubmit} noValidate>
        <div className="portal__field">
          <label htmlFor="staffId">Staff ID</label>
          <input
            id="staffId"
            name="staffId"
            type="text"
            autoComplete="username"
            placeholder="2024-1210123"
            value={staffId}
            onChange={(e) => setStaffId(e.target.value)}
          />
        </div>

        <div className="portal__field">
          <label htmlFor="password">Password</label>
          <div className="portal__input-wrap">
            <input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="••••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              className="portal__eye"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              aria-pressed={showPassword}
            >
              <EyeIcon off={!showPassword} />
            </button>
          </div>
          <Link to="/forgot-password" className="portal__forgot">
            Forgot Password?
          </Link>
        </div>

        {error && (
          <p className="portal__error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="portal__button" disabled={submitting}>
          {submitting ? 'Logging in…' : 'Log In'}
        </button>
      </form>
    </StaffPortalCard>
  )
}
