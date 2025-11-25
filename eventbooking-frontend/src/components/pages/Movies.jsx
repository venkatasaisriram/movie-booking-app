import { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";

const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchMovies();
  }, []);

  async function fetchMovies() {
    try {
      const response = await api.get("/api/movies");
      setMovies(response.data);
    } catch (err) {
      setError("Failed to fetch movies");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <p className="text-center mt-6 text-gray-600">Loading...</p>;
  }

  if (error) {
    return <p className="text-red-500 mt-6 text-center">{error}</p>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Movies</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {movies.map((movie) => (
          <Link to={`/movies/${movie.id}`} key={movie.id}>
            <div className="bg-white shadow rounded p-3 hover:shadow-lg transition">
              <img
                src={movie.posterUrl}
                alt={movie.title}
                className="w-full h-48 object-cover rounded"
              />
              <h3 className="text-lg font-semibold mt-2">{movie.title}</h3>
              <p className="text-sm text-gray-600">
                Language: {movie.language}
              </p>
              <p className="text-sm text-gray-600">
                Release: {movie.releaseDate}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Movies;
