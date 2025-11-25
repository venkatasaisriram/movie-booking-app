// import { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import api from "../api/axios";
// import { useAuth } from "../context/AuthContext";

// const Booking = () => {
//   const { id: showId } = useParams(); // show id from route /book/:id
//   const [show, setShow] = useState(null);
//   const [seatCount, setSeatCount] = useState(1);
//   const [userId, setUserId] = useState(null); // fallback if we cannot fetch
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const { token, email } = useAuth();
//   const navigate = useNavigate();

//   useEffect(() => {
//     loadShow();
//     // attempt to fetch current user id from backend (optional endpoint)
//     fetchCurrentUserId();
//     // eslint-disable-next-line
//   }, []);

//   async function loadShow() {
//     try {
//       const res = await api.get(`/api/shows/${showId}`);
//       setShow(res.data);
//     } catch (err) {
//       setError("Failed to load show");
//     } finally {
//       setLoading(false);
//     }
//   }

//   // Try to fetch current user id via /api/auth/me (backend must provide)
//   async function fetchCurrentUserId() {
//     try {
//       const res = await api.get("/api/auth/me"); // optional; implement in backend
//       setUserId(res.data.id);
//     } catch (err) {
//       // backend may not expose this endpoint; fallback to asking user to enter id
//       console.info(
//         "No /api/auth/me endpoint available. Please provide userId manually."
//       );
//     }
//   }

//   const handleBook = async (e) => {
//     e.preventDefault();
//     setError("");
//     setSuccess("");
//     if (!userId) {
//       setError(
//         "UserId not available. Enter your user id or implement /api/auth/me in backend."
//       );
//       return;
//     }
//     try {
//       const body = {
//         userId,
//         showId: Number(showId),
//         seatCount: Number(seatCount),
//       };
//       const res = await api.post("/api/bookings", body);
//       setSuccess("Booking successful!");
//       // optional: navigate to booking history
//       navigate(`/bookings/user/${userId}`);
//     } catch (err) {
//       setError(err.response?.data || "Booking failed");
//     }
//   };

//   if (loading) return <p className="text-center mt-6">Loading show...</p>;

//   return (
//     <div className="max-w-3xl mx-auto p-6">
//       {error && <p className="text-red-500 mb-4">{error}</p>}
//       {success && <p className="text-green-600 mb-4">{success}</p>}
//       {show ? (
//         <div className="bg-white shadow rounded p-6">
//           <h2 className="text-2xl font-bold mb-2">{show.movie?.title}</h2>
//           <p className="text-sm text-gray-600 mb-2">{show.theatre?.name}</p>
//           <p className="mb-4">
//             {show.showDate} • {show.showTime}
//           </p>
//           <p className="mb-4">Price: ₹{show.price}</p>

//           <form onSubmit={handleBook} className="space-y-3">
//             {!userId && (
//               <div>
//                 <label className="text-sm font-semibold">Your User ID</label>
//                 <input
//                   value={userId || ""}
//                   onChange={(e) => setUserId(e.target.value)}
//                   className="border p-2 rounded w-full mt-1"
//                 />
//                 <p className="text-xs text-gray-500 mt-1">
//                   If your backend exposes `/api/auth/me` this will be filled
//                   automatically.
//                 </p>
//               </div>
//             )}

//             <div>
//               <label className="text-sm font-semibold">Seats</label>
//               <input
//                 type="number"
//                 min="1"
//                 value={seatCount}
//                 onChange={(e) => setSeatCount(e.target.value)}
//                 className="border p-2 rounded w-full mt-1"
//               />
//             </div>

//             <div>
//               <button className="bg-blue-600 text-white px-4 py-2 rounded">
//                 Book
//               </button>
//             </div>
//           </form>
//         </div>
//       ) : (
//         <p>No show found.</p>
//       )}
//     </div>
//   );
// };

// export default Booking;

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";

const Booking = () => {
  const { id: showId } = useParams();
  const [show, setShow] = useState(null);
  const [seatCount, setSeatCount] = useState(1);
  const [userId, setUserId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    loadShow();
    fetchCurrentUserId();
  }, []);

  async function loadShow() {
    try {
      const res = await api.get(`/api/shows/${showId}`);
      setShow(res.data);
    } catch (err) {
      setError("Failed to load show");
    } finally {
      setLoading(false);
    }
  }

  async function fetchCurrentUserId() {
    try {
      const res = await api.get("/api/auth/me");
      setUserId(res.data.id);
    } catch (err) {
      console.info("No /api/auth/me endpoint available.");
    }
  }

  const handleBook = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!userId) {
      setError(
        "UserId not available. Enter your user id or implement /api/auth/me."
      );
      return;
    }

    try {
      const body = {
        userId,
        showId: Number(showId),
        seatCount: Number(seatCount),
      };
      const res = await api.post("/api/bookings", body);

      setSuccess("Booking successful!");
      navigate(`/bookings/user/${userId}`);
    } catch (err) {
      setError(err.response?.data || "Booking failed");
    }
  };

  if (loading) return <p className="text-center mt-6">Loading show...</p>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      {error && <p className="text-red-500 mb-4">{error}</p>}
      {success && <p className="text-green-600 mb-4">{success}</p>}

      {show ? (
        <div className="bg-white shadow rounded p-6">
          <h2 className="text-2xl font-bold mb-2">{show.movieTitle}</h2>
          <p className="text-sm text-gray-600 mb-2">{show.theatreName}</p>
          <p className="mb-4">
            {show.showDate} • {show.showTime}
          </p>
          <p className="mb-4">Price: ₹{show.price}</p>

          <form onSubmit={handleBook} className="space-y-3">
            {!userId && (
              <div>
                <label className="text-sm font-semibold">Your User ID</label>
                <input
                  value={userId || ""}
                  onChange={(e) => setUserId(e.target.value)}
                  className="border p-2 rounded w-full mt-1"
                />
                <p className="text-xs text-gray-500 mt-1">
                  If `/api/auth/me` exists, this will fill automatically.
                </p>
              </div>
            )}

            <div>
              <label className="text-sm font-semibold">Seats</label>
              <input
                type="number"
                min="1"
                value={seatCount}
                onChange={(e) => setSeatCount(e.target.value)}
                className="border p-2 rounded w-full mt-1"
              />
            </div>

            <button className="bg-blue-600 text-white px-4 py-2 rounded">
              Book Tickets
            </button>
          </form>
        </div>
      ) : (
        <p>No show found.</p>
      )}
    </div>
  );
};

export default Booking;
