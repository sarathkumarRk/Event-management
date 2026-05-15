import { useEffect, useState } from "react";
import axios from "axios";

const API_BASE_URL = "http://127.0.0.1:8000";

export default function AdminDashboard() {
  const [dashboard, setDashboard] = useState(null);
  const [users, setUsers] = useState([]);
  const [events, setEvents] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  const authHeaders = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    try {
      const [dashboardRes, usersRes, eventsRes, bookingsRes] =
        await Promise.all([
          axios.get(
            `${API_BASE_URL}/admin/dashboard`,
            authHeaders
          ),
          axios.get(
            `${API_BASE_URL}/admin/users`,
            authHeaders
          ),
          axios.get(
            `${API_BASE_URL}/admin/events`,
            authHeaders
          ),
          axios.get(
            `${API_BASE_URL}/admin/bookings`,
            authHeaders
          ),
        ]);

      setDashboard(dashboardRes.data);
      setUsers(usersRes.data);
      setEvents(eventsRes.data);
      setBookings(bookingsRes.data);
    } catch (error) {
      console.error("Failed to load admin data", error);
      alert("Failed to load admin dashboard");
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (userId) => {
    if (!window.confirm("Delete this user?")) return;

    try {
      await axios.delete(
        `${API_BASE_URL}/admin/users/${userId}`,
        authHeaders
      );
      fetchAllData();
    } catch (error) {
      alert(
        error.response?.data?.detail ||
          "Failed to delete user"
      );
    }
  };

  const deleteEvent = async (eventId) => {
    if (!window.confirm("Delete this event?")) return;

    try {
      await axios.delete(
        `${API_BASE_URL}/admin/events/${eventId}`,
        authHeaders
      );
      fetchAllData();
    } catch (error) {
      alert(
        error.response?.data?.detail ||
          "Failed to delete event"
      );
    }
  };

  if (loading) {
    return (
      <div className="text-center py-10 text-white">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-4xl font-bold mb-8">
        Admin Dashboard
      </h1>

      {/* Summary Cards */}
      {dashboard && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          <Card
            title="Users"
            value={dashboard.total_users}
          />
          <Card
            title="Events"
            value={dashboard.total_events}
          />
          <Card
            title="Bookings"
            value={dashboard.total_bookings}
          />
          <Card
            title="Revenue"
            value={`₹${dashboard.total_revenue}`}
          />
        </div>
      )}

      {/* Users */}
      <Section title="Users">
        <table className="w-full">
          <thead>
            <tr className="text-left border-b border-gray-700">
              <th className="py-2">ID</th>
              <th>Email</th>
              <th>Role</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className="border-b border-gray-800"
              >
                <td className="py-2">{user.id}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>
                  {user.role !== "admin" && (
                    <button
                      onClick={() =>
                        deleteUser(user.id)
                      }
                      className="bg-red-600 px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      {/* Events */}
      <Section title="Events">
        <table className="w-full">
          <thead>
            <tr className="text-left border-b border-gray-700">
              <th className="py-2">ID</th>
              <th>Title</th>
              <th>Location</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => (
              <tr
                key={event.id}
                className="border-b border-gray-800"
              >
                <td className="py-2">{event.id}</td>
                <td>{event.title}</td>
                <td>{event.location}</td>
                <td>
                  <button
                    onClick={() =>
                      deleteEvent(event.id)
                    }
                    className="bg-red-600 px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      {/* Bookings */}
      <Section title="Bookings">
        <table className="w-full">
          <thead>
            <tr className="text-left border-b border-gray-700">
              <th className="py-2">ID</th>
              <th>Event ID</th>
              <th>Attendee ID</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr
                key={booking.id}
                className="border-b border-gray-800"
              >
                <td className="py-2">{booking.id}</td>
                <td>{booking.event_id}</td>
                <td>{booking.attendee_id}</td>
                <td>₹{booking.total_amount}</td>
                <td>{booking.booking_status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="bg-gray-800 rounded-xl p-6 shadow-lg">
      <h3 className="text-gray-400 text-sm">
        {title}
      </h3>
      <p className="text-3xl font-bold mt-2">
        {value}
      </p>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div className="bg-gray-800 rounded-xl p-6 mb-8 shadow-lg overflow-x-auto">
      <h2 className="text-2xl font-semibold mb-4">
        {title}
      </h2>
      {children}
    </div>
  );
}