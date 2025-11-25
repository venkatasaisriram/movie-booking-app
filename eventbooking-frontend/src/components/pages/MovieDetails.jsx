import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/axios";

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getMovie();
  }, [id]);

  const getMovie = async () => {
    try {
      const response = await api.get(`/api/movies/${id}`);
      setMovie(response.data);
    } catch (err) {
      setError("Failed to load movie details");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <p className="text-center mt-6">Loading...</p>;
  }

  if (error) {
    return <p className="text-red-500 text-center mt-6">{error}</p>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex gap-6 bg-white p-4 rounded shadow">
        <img
          src={movie.posterUrl}
          alt={movie.title}
          className="w-64 rounded shadow"
        />
        <div>
          <h1 className="text-3xl font-bold mb-2">{movie.title}</h1>
          <p className="text-gray-700 mb-3">{movie.description}</p>

          <p>
            <strong>Language:</strong> {movie.language}
          </p>
          <p>
            <strong>Release Date:</strong> {movie.releaseDate || "N/A"}
          </p>
          <p>
            <strong>Duration:</strong>{" "}
            {movie.duration ? movie.duration + " min" : "N/A"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
