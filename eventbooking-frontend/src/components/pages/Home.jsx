import { useAuth } from "../context/AuthContext";

const Home = () => {
  const { token } = useAuth();

  return (
    <div className="p-8 text-center bg-gray-100 min-h-screen">
      <h1 className="text-4xl font-bold mb-4 text-blue-700">
        Welcome to MovieBooking 🎬
      </h1>

      <p className="text-gray-600 text-lg max-w-xl mx-auto mb-6">
        Book your favorite movies and shows easily.
      </p>

      {!token ? (
        <p className="text-red-500 font-semibold text-lg">
          Please login to browse Movies or Shows.
        </p>
      ) : (
        <div className="flex justify-center gap-4 mt-6">
          <a
            href="/movies"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            Browse Movies
          </a>

          <a
            href="/shows"
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
          >
            View Shows
          </a>
        </div>
      )}
    </div>
  );
};

export default Home;
