import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

const AddTheatre = () => {
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/api/theatres", { name, location });
      navigate("/shows");
    } catch (err) {
      setError(err.response?.data || "Failed to add theatre");
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Add Theatre</h1>
      {error && <p className="text-red-500 mb-2">{error}</p>}
      <form
        onSubmit={handleSubmit}
        className="space-y-3 bg-white p-4 rounded shadow"
      >
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
          className="border p-2 rounded w-full"
        />
        <input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Location"
          className="border p-2 rounded w-full"
        />
        <div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Add Theatre
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddTheatre;
