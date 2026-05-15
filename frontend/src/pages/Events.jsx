import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import API from '../api/axios'

export default function Events() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchEvents()
  }, [])

  const fetchEvents = async () => {
    try {
      const res = await API.get('/events')

      let eventData = res.data

      // If backend returns { items: [...] }
      if (eventData.items) {
        eventData = eventData.items
      }

      // If backend returns { data: [...] }
      if (eventData.data) {
        eventData = eventData.data
      }

      // Ensure array
      if (!Array.isArray(eventData)) {
        eventData = []
      }

      setEvents(eventData)
    } catch (err) {
      console.error(err)
      setEvents([])
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">
        <p className="text-xl font-semibold text-slate-600">
          Loading events...
        </p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-extrabold text-slate-800 mb-8">
          Upcoming Events
        </h1>

        {events.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-xl p-10 text-center">
            <p className="text-xl text-slate-500">
              No events found.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event) => (
              <div
                key={event.id}
                className="bg-white/90 backdrop-blur-sm border border-white shadow-xl rounded-3xl p-6 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
              >
                <h2 className="text-2xl font-bold text-slate-800 mb-3">
                  {event.title}
                </h2>

                <p className="text-slate-600 mb-2">
                  📍 {event.location}
                </p>

                <p className="text-3xl font-bold text-emerald-600 mb-2">
                  ₹{event.ticket_price}
                </p>

                <p className="text-sm font-medium text-indigo-600 bg-indigo-50 inline-block px-3 py-1 rounded-full mb-6">
                  {event.available_capacity} seats left
                </p>

                <Link
                  to={`/events/${event.id}`}
                  className="block w-full text-center bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300"
                >
                  View Details
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}