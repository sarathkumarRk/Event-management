import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import API from '../api/axios'

export default function BookingHistory() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchBookings()
  }, [])

  const fetchBookings = async () => {
    try {
      const res = await API.get('/bookings/my')
      setBookings(res.data)
    } catch (err) {
      console.error(err)
      setBookings([])
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">
        <p className="text-xl font-semibold text-slate-600">
          Loading bookings...
        </p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-10 text-center">
          My Bookings
        </h1>

        {bookings.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-xl p-10 text-center">
            <p className="text-xl text-slate-500">
              No bookings found.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-xl border border-white p-8 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >
                <h2 className="text-2xl font-bold text-slate-800 mb-6">
                  {booking.event_title}
                </h2>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between bg-slate-50 p-4 rounded-xl">
                    <span className="text-slate-500 font-medium">
                      Booking Status
                    </span>
                    <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 font-semibold text-sm">
                      {booking.booking_status}
                    </span>
                  </div>

                  <div className="flex items-center justify-between bg-slate-50 p-4 rounded-xl">
                    <span className="text-slate-500 font-medium">
                      Payment Status
                    </span>
                    <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm">
                      {booking.payment_status}
                    </span>
                  </div>
                </div>

                {booking.ticket_id && (
                  <Link
                    to={`/ticket/${booking.ticket_id}`}
                    className="block w-full text-center bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300"
                  >
                    🎫 View Ticket
                  </Link>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}