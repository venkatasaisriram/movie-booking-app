import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const BookingHistory = () => {
  const { userId: paramUserId } = useParams(); // optional param
  const { token, email } = useAuth();
  const [userId, setUserId] = useState(paramUserId || null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // try to auto-fill user id via /api/auth/me if not provided
    if (!userId) {
      fetchCurrentUserId();
    } else {
      fetchBookings(userId);
    }
    // eslint-disable-next-line
  }, [userId]);

  async function fetchCurrentUserId() {
    try {
      const res = await api.get("/api/auth/me"); // optional endpoint
      const id = res.data.id;
      setUserId(id);
    } catch (err) {
      setError(
        "Cannot determine userId. Provide userId in URL or implement /api/auth/me on backend."
      );
      setLoading(false);
    }
  }

  async function fetchBookings(id) {
    try {
      const res = await api.get(`/api/bookings/user/${id}`);
      setBookings(res.data);
    } catch (err) {
      setError("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <p className="text-center mt-6">Loading...</p>;
  if (error) return <p className="text-red-500 text-center mt-6">{error}</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">My Bookings</h1>
      {bookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => (
            <div key={b.bookingId} className="bg-white shadow rounded p-4">
              <h3 className="font-semibold">{b.movieTitle}</h3>
              <p className="text-sm text-gray-600">{b.theatreName}</p>
              <p>
                {b.showDate} • {b.showTime}
              </p>
              <p>
                Seats: {b.seatCount} • Total: ₹{b.totalAmount}
              </p>
              <p className="text-xs text-gray-500 mt-2">
                Booked: {b.bookingTime}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BookingHistory;
