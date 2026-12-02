import { useState } from 'react'
import { Link } from 'react-router-dom'
import { forgotPassword } from '../api/auth.js'
import StaffPortalCard from '../components/StaffPortalCard.jsx'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    setError('')
    setNotice('')
    try {
      setNotice(await forgotPassword(email.trim()))
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <StaffPortalCard subtitle="Reset your password with your email">
      <form className="portal__form" onSubmit={handleSubmit} noValidate>
        <div className="portal__field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="example@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {error && (
          <p className="portal__error" role="alert">
            {error}
          </p>
        )}
        {notice && (
          <p className="portal__notice" role="status">
            {notice}
          </p>
        )}

        <button type="submit" className="portal__button" disabled={submitting}>
          {submitting ? 'Sending…' : 'Send Reset Link'}
        </button>
        <Link to="/login" className="portal__back">
          Back to Login
        </Link>
      </form>
    </StaffPortalCard>
  )
}
