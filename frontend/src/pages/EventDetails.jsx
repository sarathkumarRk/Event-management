import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import API from '../api/axios'
import { useAuth } from '../context/AuthContext'

export default function EventDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()

  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [booking, setBooking] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchEvent()
  }, [id])

  const fetchEvent = async () => {
    try {
      const res = await API.get(`/events/${id}`)
      setEvent(res.data)
    } catch (err) {
      console.error(err)
      setError('Failed to load event.')
    } finally {
      setLoading(false)
    }
  }

  const handleBook = async () => {
    // If user is not logged in, redirect to login
    if (!user) {
      navigate('/login')
      return
    }

    // Only attendees and admins can book
    if (
      user.role !== 'attendee' &&
      user.role !== 'admin'
    ) {
      setError('Only attendees can book tickets.')
      return
    }

    setBooking(true)

    // Redirect to Stripe checkout page
    navigate(`/checkout/${id}`)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">
        <p className="text-xl font-semibold text-slate-600">
          Loading event details...
        </p>
      </div>
    )
  }

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">
        <p className="text-xl text-slate-500">
          Event not found.
        </p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl border border-white p-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-6">
            {event.title}
          </h1>

          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            {event.description}
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-slate-50 p-5 rounded-2xl">
              <p className="text-sm text-slate-500 mb-1">
                📍 Location
              </p>
              <p className="text-xl font-semibold text-slate-800">
                {event.location}
              </p>
            </div>

            <div className="bg-slate-50 p-5 rounded-2xl">
              <p className="text-sm text-slate-500 mb-1">
                📅 Date & Time
              </p>
              <p className="text-xl font-semibold text-slate-800">
                {new Date(
                  event.event_date
                ).toLocaleString()}
              </p>
            </div>

            <div className="bg-emerald-50 p-5 rounded-2xl">
              <p className="text-sm text-emerald-600 mb-1">
                💰 Ticket Price
              </p>
              <p className="text-3xl font-bold text-emerald-600">
                ₹{event.ticket_price}
              </p>
            </div>

            <div className="bg-indigo-50 p-5 rounded-2xl">
              <p className="text-sm text-indigo-600 mb-1">
                🎟 Available Seats
              </p>
              <p className="text-3xl font-bold text-indigo-600">
                {event.available_capacity}
              </p>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl mb-6">
              {error}
            </div>
          )}

          <button
            onClick={handleBook}
            disabled={
              booking ||
              event.available_capacity <= 0
            }
            className="w-full bg-gradient-to-r from-emerald-500 to-green-600 text-white py-4 rounded-2xl text-xl font-semibold shadow-lg hover:from-emerald-600 hover:to-green-700 transition-all duration-300 disabled:opacity-50"
          >
            {event.available_capacity <= 0
              ? 'Sold Out'
              : booking
              ? 'Processing...'
              : '🎫 Book Ticket'}
          </button>
        </div>
      </div>
    </div>
  )
}