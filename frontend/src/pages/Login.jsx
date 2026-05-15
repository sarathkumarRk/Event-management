import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../api/axios'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const res = await API.post('/auth/login', {
        email,
        password,
      })

      // Save JWT token
      login(res.data.access_token)

      // Success Alert
      alert('✅ Login successful!')

      // Redirect based on role
      const role = res.data.user?.role

      if (role === 'admin') {
        navigate('/admin/dashboard')
      } else if (role === 'organizer') {
        navigate('/organizer/dashboard')
      } else {
        navigate('/attendee/dashboard')
      }
    } catch (err) {
      const message =
        err.response?.data?.detail ||
        'Login failed. Please try again.'

      setError(message)

      // Error Alert
      alert(`❌ ${message}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl border border-white p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">🔐</div>
          <h1 className="text-4xl font-extrabold text-slate-800">
            Welcome Back
          </h1>
          <p className="text-slate-500 mt-2">
            Sign in to continue to your account
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl mb-6">
            {error}
          </div>
        )}

        {/* Login Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          <input
            type="email"
            required
            className="w-full border border-slate-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Email Address"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <input
            type="password"
            required
            className="w-full border border-slate-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-xl font-semibold text-lg shadow-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 disabled:opacity-50"
          >
            {loading
              ? 'Signing In...'
              : '🚀 Login'}
          </button>
        </form>

        {/* Register Link */}
        <p className="mt-6 text-center text-slate-600">
          Don&apos;t have an account?{' '}
          <Link
            to="/register"
            className="text-indigo-600 font-semibold hover:text-indigo-700"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  )
}