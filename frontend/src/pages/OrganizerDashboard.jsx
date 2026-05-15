import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import API from '../api/axios'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts'

export default function OrganizerDashboard() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboard()
  }, [])

  const fetchDashboard = async () => {
    try {
      const res = await API.get('/dashboard/organizer')
      setData(res.data)
    } catch (err) {
      console.error('Failed to load organizer dashboard', err)
      alert(
        err.response?.data?.detail ||
          'Failed to load organizer dashboard'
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
  const chartData =
    data.events?.map((event) => ({
      name:
        event.title.length > 12
          ? event.title.slice(0, 12) + '...'
          : event.title,
      tickets:
        event.total_capacity -
        event.available_capacity,
      revenue: event.revenue || 0,
    })) || []

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-10">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800">
              Organizer Dashboard
            </h1>
            <p className="text-slate-500 mt-2">
              Manage your events and track performance
            </p>
          </div>

          <Link
            to="/organizer/create-event"
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300"
          >
            ➕ Create Event
          </Link>
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <Card
            title="🎉 Total Events"
            value={data.total_events}
          />
          <Card
            title="🎟 Total Bookings"
            value={data.total_bookings}
          />
          <Card
            title="💰 Revenue"
            value={`₹${data.total_revenue}`}
            valueClass="text-emerald-600"
          />
        </div>

        {/* Charts */}
        {chartData.length > 0 && (
          <div className="grid lg:grid-cols-2 gap-8 mb-10">
            {/* Tickets Sold Bar Chart */}
            <div className="bg-white rounded-3xl shadow-xl p-6">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">
                🎟 Tickets Sold by Event
              </h2>

              <ResponsiveContainer
                width="100%"
                height={300}
              >
                <BarChart data={chartData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                  />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="tickets" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Revenue Line Chart */}
            <div className="bg-white rounded-3xl shadow-xl p-6">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">
                📈 Revenue Trend
              </h2>

              <ResponsiveContainer
                width="100%"
                height={300}
              >
                <LineChart data={chartData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                  />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    strokeWidth={3}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Events Section */}
        <h2 className="text-3xl font-bold text-slate-800 mb-6">
          Your Events
        </h2>

        {data.events?.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-xl p-10 text-center">
            <p className="text-xl text-slate-500">
              No events created yet.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            {data.events.map((event) => {
              const sold =
                event.total_capacity -
                event.available_capacity
              const percentage =
                event.total_capacity > 0
                  ? (sold /
                      event.total_capacity) *
                    100
                  : 0

              return (
                <div
                  key={event.id}
                  className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-xl border border-white p-8 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-2xl font-bold text-slate-800">
                      {event.title}
                    </h3>

                    {event.available_capacity ===
                      0 && (
                      <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-semibold">
                        Sold Out
                      </span>
                    )}
                  </div>

                  <p className="text-slate-600 mb-2">
                    📍 {event.location}
                  </p>

                  <p className="text-slate-600 mb-4">
                    📅{' '}
                    {new Date(
                      event.event_date
                    ).toLocaleString()}
                  </p>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-slate-500 mb-1">
                      <span>Capacity Usage</span>
                      <span>
                        {percentage.toFixed(0)}%
                      </span>
                    </div>

                    <div className="w-full bg-slate-200 rounded-full h-3">
                      <div
                        className="bg-green-500 h-3 rounded-full"
                        style={{
                          width: `${percentage}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <StatRow
                      label="Tickets Sold"
                      value={sold}
                    />

                    <StatRow
                      label="Revenue"
                      value={`₹${event.revenue}`}
                      valueClass="text-emerald-600"
                    />

                    <StatRow
                      label="Seats Left"
                      value={
                        event.available_capacity
                      }
                      valueClass="text-indigo-600"
                    />
                  </div>
                </div>
              )
            })}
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