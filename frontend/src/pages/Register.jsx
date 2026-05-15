import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import API from '../api/axios'

export default function Register() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    email: '',
    password: '',
    role: 'attendee',
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      await API.post('/auth/register', form)

      // Success alert
      alert('✅ Registration successful! Please login.')

      // Redirect to login page
      navigate('/login')
    } catch (err) {
      const message =
        err.response?.data?.detail ||
        'Registration failed.'

      setError(message)

      // Error alert
      alert(`❌ ${message}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-green-50 to-emerald-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl border border-white p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">📝</div>
          <h1 className="text-4xl font-extrabold text-slate-800">
            Create Account
          </h1>
          <p className="text-slate-500 mt-2">
            Join and start using the Event SaaS platform
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl mb-6">
            {error}
          </div>
        )}

        {/* Register Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          {/* Email */}
          <input
            name="email"
            type="email"
            required
            className="w-full border border-slate-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
          />

          {/* Password */}
          <input
            name="password"
            type="password"
            required
            className="w-full border border-slate-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
          />

          {/* Role Selection */}
          <select
            name="role"
            className="w-full border border-slate-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
            value={form.role}
            onChange={handleChange}
          >
            <option value="attendee">
              Attendee
            </option>
            <option value="organizer">
              Organizer
            </option>
            <option value="admin">
              Admin
            </option>
          </select>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-emerald-500 to-green-600 text-white py-4 rounded-xl font-semibold text-lg shadow-lg hover:from-emerald-600 hover:to-green-700 transition-all duration-300 disabled:opacity-50"
          >
            {loading
              ? 'Creating Account...'
              : '🚀 Register'}
          </button>
        </form>

        {/* Login Link */}
        <p className="mt-6 text-center text-slate-600">
          Already have an account?{' '}
          <Link
            to="/login"
            className="text-emerald-600 font-semibold hover:text-emerald-700"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  )
}