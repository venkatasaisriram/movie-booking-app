// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import api from "../api/axios";

// const Shows = () => {
//   const [shows, setShows] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     fetchShows();
//   }, []);

//   async function fetchShows() {
//     try {
//       const res = await api.get("/api/shows");
//       setShows(res.data);
//     } catch (err) {
//       setError("Failed to load shows");
//     } finally {
//       setLoading(false);
//     }
//   }

//   if (loading) return <p className="text-center mt-6">Loading shows...</p>;
//   if (error) return <p className="text-red-500 text-center mt-6">{error}</p>;

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold mb-4">All Shows</h1>
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//         {shows.map((show) => (
//           <div key={show.id} className="bg-white shadow rounded p-3">
//             <h3 className="font-semibold">{show.movie?.title || "Untitled"}</h3>
//             <p className="text-sm text-gray-600">{show.theatre?.name}</p>
//             <p className="text-sm text-gray-600">
//               {show.showDate} • {show.showTime}
//             </p>
//             <p className="text-sm text-gray-600">Price: ₹{show.price}</p>
//             <Link
//               to={`/book/${show.id}`}
//               className="mt-3 inline-block bg-blue-600 text-white px-3 py-1 rounded"
//             >
//               Book Now
//             </Link>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Shows;

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

const Shows = () => {
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchShows();
  }, []);

  async function fetchShows() {
    try {
      const res = await api.get("/api/shows");
      setShows(res.data);
    } catch (err) {
      setError("Failed to load shows");
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <p className="text-center mt-6">Loading shows...</p>;
  if (error) return <p className="text-red-500 text-center mt-6">{error}</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">All Shows</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {shows.map((show) => (
          <div key={show.id} className="bg-white shadow rounded p-3">
            <h3 className="font-semibold">{show.movieTitle}</h3>
            <p className="text-sm text-gray-600">{show.theatreName}</p>
            <p className="text-sm text-gray-600">
              {show.showDate} • {show.showTime}
            </p>
            <p className="text-sm text-gray-600">Price: ₹{show.price}</p>

            <Link
              to={`/book/${show.id}`}
              className="mt-3 inline-block bg-blue-600 text-white px-3 py-1 rounded"
            >
              Book Now
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shows;
