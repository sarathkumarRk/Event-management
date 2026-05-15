import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../api/axios'

export default function CreateEvent() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    title: '',
    description: '',
    location: '',
    event_date: '',
    total_capacity: 100,
    ticket_price: 500,
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target

    setForm({
      ...form,
      [name]:
        name === 'total_capacity' ||
        name === 'ticket_price'
          ? Number(value)
          : value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      await API.post('/events', form)
      navigate('/organizer/dashboard')
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          'Failed to create event.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl border border-white p-8">
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">🎉</div>
          <h1 className="text-4xl font-extrabold text-slate-800">
            Create Event
          </h1>
          <p className="text-slate-500 mt-2">
            Publish your event and start selling tickets
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl mb-6">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          <input
            name="title"
            required
            className="w-full border border-slate-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Event Title"
            value={form.title}
            onChange={handleChange}
          />

          <textarea
            name="description"
            required
            rows="4"
            className="w-full border border-slate-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
          />

          <input
            name="location"
            required
            className="w-full border border-slate-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Location"
            value={form.location}
            onChange={handleChange}
          />

          <input
            name="event_date"
            type="datetime-local"
            required
            className="w-full border border-slate-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={form.event_date}
            onChange={handleChange}
          />

          <div className="grid md:grid-cols-2 gap-5">
            <input
              name="total_capacity"
              type="number"
              required
              min="1"
              className="w-full border border-slate-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={form.total_capacity}
              onChange={handleChange}
              placeholder="Total Capacity"
            />

            <input
              name="ticket_price"
              type="number"
              required
              min="0"
              className="w-full border border-slate-200 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={form.ticket_price}
              onChange={handleChange}
              placeholder="Ticket Price"
            />
          </div>

          <button
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-xl font-semibold text-lg shadow-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 disabled:opacity-50"
          >
            {loading
              ? 'Creating Event...'
              : '🚀 Create Event'}
          </button>
        </form>
      </div>
    </div>
  )
}