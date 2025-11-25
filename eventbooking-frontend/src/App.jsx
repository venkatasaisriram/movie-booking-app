import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/pages/Navbar";
import ProtectedRoute from "./components/routes/ProtectedRoute";
import Login from "./components/pages/Login";
import Register from "./components/pages/Register";
import Movies from "./components/pages/Movies";
import MovieDetails from "./components/pages/MovieDetails";
import Shows from "./components/pages/Shows";
import Booking from "./components/pages/Booking";
import BookingHistory from "./components/pages/BookingHistory";
import AddMovie from "./components/pages/AddMovie";
import AddTheatre from "./components/pages/AddTheatre";
import AddShow from "./components/pages/AddShow";
import Home from "./components/pages/Home";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/movies" element={<Movies />} />
        <Route path="/movies/:id" element={<MovieDetails />} />

        <Route path="/shows" element={<Shows />} />
        <Route
          path="/book/:id"
          element={
            <ProtectedRoute>
              <Booking />
            </ProtectedRoute>
          }
        />

        <Route
          path="/bookings/user/:userId"
          element={
            <ProtectedRoute>
              <BookingHistory />
            </ProtectedRoute>
          }
        />

        {/* Admin protected */}
        <Route
          path="/admin/add-movie"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <AddMovie />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/add-theatre"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <AddTheatre />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/add-show"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <AddShow />
            </ProtectedRoute>
          }
        />

        {/* fallback 403 page */}
        <Route
          path="/403"
          element={<div className="p-8 text-center">403 - Forbidden</div>}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
