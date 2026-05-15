import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import API from '../api/axios'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
} from 'recharts'

export default function AttendeeDashboard() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboard()
  }, [])

  const fetchDashboard = async () => {
    try {
      const res = await API.get('/dashboard/attendee')
      setData(res.data)
    } catch (err) {
      console.error('Failed to load attendee dashboard', err)
      alert(
        err.response?.data?.detail ||
          'Failed to load attendee dashboard'
      )
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">
        <p className="text-xl font-semibold text-slate-600">
          Loading dashboard...
        </p>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">
        <p className="text-xl text-slate-500">
          No data available.
        </p>
      </div>
    )
  }

  // Chart Data
  const bookingChartData = [
    {
      name: 'Bookings',
      value: data.total_bookings || 0,
    },
    {
      name: 'Confirmed',
      value: data.confirmed_tickets || 0,
    },
    {
      name: 'Upcoming',
      value: data.upcoming_events || 0,
    },
  ]

  const pieData = [
    {
      name: 'Confirmed',
      value: data.confirmed_tickets || 0,
    },
    {
      name: 'Other',
      value:
        (data.total_bookings || 0) -
        (data.confirmed_tickets || 0),
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-10 text-center">
          Attendee Dashboard
        </h1>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <Card
            title="🎫 Total Bookings"
            value={data.total_bookings || 0}
          />
          <Card
            title="✅ Confirmed Tickets"
            value={data.confirmed_tickets || 0}
            valueClass="text-emerald-600"
          />
          <Card
            title="📅 Upcoming Events"
            value={data.upcoming_events || 0}
            valueClass="text-indigo-600"
          />
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-8 mb-10">
          {/* Bar Chart */}
          <div className="bg-white rounded-3xl shadow-xl p-6">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">
              📊 Booking Summary
            </h2>

            <ResponsiveContainer
              width="100%"
              height={300}
            >
              <BarChart data={bookingChartData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Pie Chart */}
          <div className="bg-white rounded-3xl shadow-xl p-6">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">
              🥧 Ticket Distribution
            </h2>

            <ResponsiveContainer
              width="100%"
              height={300}
            >
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={100}
                  label
                />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex justify-center mb-10">
          <Link
            to="/events"
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300"
          >
            🔍 Browse Events
          </Link>
        </div>

        {/* Recent Bookings */}
        <h2 className="text-3xl font-bold text-slate-800 mb-6">
          Recent Bookings
        </h2>

        {data.recent_bookings?.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-xl p-10 text-center">
            <p className="text-xl text-slate-500">
              No bookings yet.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            {data.recent_bookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-xl border border-white p-8 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >
                <h3 className="text-2xl font-bold text-slate-800 mb-4">
                  {booking.event_title}
                </h3>

                <div className="space-y-3 mb-6">
                  <StatRow
                    label="Booking Status"
                    value={
                      booking.booking_status
                    }
                    valueClass="text-emerald-600"
                  />

                  <StatRow
                    label="Payment Status"
                    value={
                      booking.payment_status
                    }
                    valueClass="text-blue-600"
                  />

                  <StatRow
                    label="Ticket Status"
                    value={
                      booking.ticket_status
                    }
                    valueClass={
                      booking.ticket_status ===
                      'Used'
                        ? 'text-red-600'
                        : 'text-emerald-600'
                    }
                  />
                </div>

                {booking.ticket_id && (
                  <Link
                    to={`/ticket/${booking.ticket_id}`}
                    className="block w-full text-center bg-gradient-to-r from-emerald-500 to-green-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:from-emerald-600 hover:to-green-700 transition-all duration-300"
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

function Card({
  title,
  value,
  valueClass = 'text-slate-800',
}) {
  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-xl p-6 border border-white">
      <p className="text-slate-500 mb-2">
        {title}
      </p>
      <p className={`text-4xl font-bold ${valueClass}`}>
        {value}
      </p>
    </div>
  )
}

function StatRow({
  label,
  value,
  valueClass = 'text-slate-800',
}) {
  return (
    <div className="flex justify-between bg-slate-50 p-3 rounded-xl">
      <span className="text-slate-500">
        {label}
      </span>
      <span className={`font-semibold ${valueClass}`}>
        {value}
      </span>
    </div>
  )
}