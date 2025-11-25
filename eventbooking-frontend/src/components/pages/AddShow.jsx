import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

const AddShow = () => {
  const [movies, setMovies] = useState([]);
  const [theatres, setTheatres] = useState([]);
  const [movieId, setMovieId] = useState("");
  const [theatreId, setTheatreId] = useState("");
  const [showDate, setShowDate] = useState("");
  const [showTime, setShowTime] = useState("");
  const [price, setPrice] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    loadMovies();
    loadTheatres();
  }, []);

  async function loadMovies() {
    try {
      const res = await api.get("/api/movies");
      setMovies(res.data);
    } catch (err) {
      console.error(err);
    }
  }

  async function loadTheatres() {
    try {
      const res = await api.get("/api/theatres");
      setTheatres(res.data);
    } catch (err) {
      console.error(err);
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/api/shows", {
        movieId: Number(movieId),
        theatreId: Number(theatreId),
        showDate,
        showTime,
        price: Number(price),
      });
      navigate("/shows");
    } catch (err) {
      setError(err.response?.data || "Failed to add show");
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Add Show</h1>
      {error && <p className="text-red-500 mb-2">{error}</p>}
      <form
        onSubmit={handleSubmit}
        className="space-y-3 bg-white p-4 rounded shadow"
      >
        <select
          value={movieId}
          onChange={(e) => setMovieId(e.target.value)}
          className="border p-2 rounded w-full"
        >
          <option value="">Select Movie</option>
          {movies.map((m) => (
            <option key={m.id} value={m.id}>
              {m.title}
            </option>
          ))}
        </select>

        <select
          value={theatreId}
          onChange={(e) => setTheatreId(e.target.value)}
          className="border p-2 rounded w-full"
        >
          <option value="">Select Theatre</option>
          {theatres.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name} - {t.location}
            </option>
          ))}
        </select>

        <input
          value={showDate}
          onChange={(e) => setShowDate(e.target.value)}
          placeholder="Show Date (YYYY-MM-DD)"
          className="border p-2 rounded w-full"
        />
        <input
          value={showTime}
          onChange={(e) => setShowTime(e.target.value)}
          placeholder="Show Time (HH:MM)"
          className="border p-2 rounded w-full"
        />
        <input
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Price"
          type="number"
          className="border p-2 rounded w-full"
        />

        <div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Add Show
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddShow;
