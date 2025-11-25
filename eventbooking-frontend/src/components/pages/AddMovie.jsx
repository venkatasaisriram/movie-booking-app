import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

const AddMovie = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [language, setLanguage] = useState("");
  const [duration, setDuration] = useState("");
  const [releaseDate, setReleaseDate] = useState("");
  const [posterUrl, setPosterUrl] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const body = {
        title,
        description,
        language,
        duration: Number(duration),
        releaseDate,
        posterUrl,
      };
      await api.post("/api/movies", body);
      navigate("/movies");
    } catch (err) {
      setError(err.response?.data || "Failed to add movie");
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Add Movie</h1>
      {error && <p className="text-red-500 mb-2">{error}</p>}
      <form
        onSubmit={handleSubmit}
        className="space-y-3 bg-white p-4 rounded shadow"
      >
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="border p-2 rounded w-full"
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
          className="border p-2 rounded w-full"
        />
        <input
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          placeholder="Language"
          className="border p-2 rounded w-full"
        />
        <input
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          placeholder="Duration (minutes)"
          type="number"
          className="border p-2 rounded w-full"
        />
        <input
          value={releaseDate}
          onChange={(e) => setReleaseDate(e.target.value)}
          placeholder="Release Date (YYYY-MM-DD)"
          className="border p-2 rounded w-full"
        />
        <input
          value={posterUrl}
          onChange={(e) => setPosterUrl(e.target.value)}
          placeholder="Poster URL"
          className="border p-2 rounded w-full"
        />
        <div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Add Movie
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddMovie;
