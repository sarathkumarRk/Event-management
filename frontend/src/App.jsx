import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'

import Login from './pages/Login'
import Register from './pages/Register'
import Events from './pages/Events'
import EventDetails from './pages/EventDetails'
import OrganizerDashboard from './pages/OrganizerDashboard'
import AttendeeDashboard from './pages/AttendeeDashboard'
import AdminDashboard from './pages/AdminDashboard'
import CreateEvent from './pages/CreateEvent'
import BookingHistory from './pages/BookingHistory'
import TicketPage from './pages/TicketPage'
import CheckoutPage from './pages/CheckoutPage'

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Events />} />
        <Route path="/events" element={<Events />} />
        <Route
          path="/events/:id"
          element={<EventDetails />}
        />

        <Route path="/login" element={<Login />} />
        <Route
          path="/register"
          element={<Register />}
        />

        {/* Attendee Dashboard */}
        <Route
          path="/attendee/dashboard"
          element={
            <ProtectedRoute
              roles={['attendee', 'admin']}
            >
              <AttendeeDashboard />
            </ProtectedRoute>
          }
        />

        {/* Checkout */}
        <Route
          path="/checkout/:eventId"
          element={
            <ProtectedRoute
              roles={['attendee', 'admin']}
            >
              <CheckoutPage />
            </ProtectedRoute>
          }
        />

        {/* Booking History */}
        <Route
          path="/bookings"
          element={
            <ProtectedRoute>
              <BookingHistory />
            </ProtectedRoute>
          }
        />

        {/* Ticket Page */}
        <Route
          path="/ticket/:id"
          element={
            <ProtectedRoute>
              <TicketPage />
            </ProtectedRoute>
          }
        />

        {/* Organizer Dashboard */}
        <Route
          path="/organizer/dashboard"
          element={
            <ProtectedRoute
              roles={['organizer']}
            >
              <OrganizerDashboard />
            </ProtectedRoute>
          }
        />

        {/* Create Event */}
        <Route
          path="/organizer/create-event"
          element={
            <ProtectedRoute
              roles={['organizer']}
            >
              <CreateEvent />
            </ProtectedRoute>
          }
        />

        {/* Admin Dashboard */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute
              roles={['admin']}
            >
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}