import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()

  return (
    <nav className="bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 text-white px-6 py-4 shadow-lg">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Logo */}
        <Link
          to="/events"
          className="text-2xl font-extrabold tracking-tight"
        >
          🎟 Event SaaS
        </Link>

        {/* Navigation Links */}
        <div className="flex flex-wrap items-center gap-4 md:gap-6 text-sm md:text-base font-medium">
          {/* Public */}
          <Link
            to="/events"
            className="hover:text-blue-200 transition-colors"
          >
            Events
          </Link>

          {/* Organizer Dashboard */}
          {user?.role === 'organizer' && (
            <>
              <Link
                to="/organizer/dashboard"
                className="hover:text-blue-200 transition-colors"
              >
                Organizer Dashboard
              </Link>

              <Link
                to="/organizer/create-event"
                className="hover:text-blue-200 transition-colors"
              >
                Create Event
              </Link>
            </>
          )}

          {/* Attendee Dashboard */}
          {user?.role === 'attendee' && (
            <Link
              to="/attendee/dashboard"
              className="hover:text-blue-200 transition-colors"
            >
              Attendee Dashboard
            </Link>
          )}

          {/* Admin Dashboard */}
          {user?.role === 'admin' && (
            <>
              <Link
                to="/admin/dashboard"
                className="hover:text-blue-200 transition-colors"
              >
                Admin Dashboard
              </Link>

              <Link
                to="/attendee/dashboard"
                className="hover:text-blue-200 transition-colors"
              >
                Attendee View
              </Link>
            </>
          )}

          {/* Booking History */}
          {user && (
            <Link
              to="/bookings"
              className="hover:text-blue-200 transition-colors"
            >
              My Bookings
            </Link>
          )}

          {/* Login/Register or Logout */}
          {!user ? (
            <>
              <Link
                to="/login"
                className="hover:text-blue-200 transition-colors"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="bg-white text-slate-900 px-4 py-2 rounded-lg font-semibold hover:bg-slate-100 transition"
              >
                Register
              </Link>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <span className="text-sm text-blue-100">
                {user.email}
              </span>

              <button
                onClick={logout}
                className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg font-semibold transition"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}