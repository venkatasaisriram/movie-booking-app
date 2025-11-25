// import { Link } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";


// const Navbar = () => {
//   const { token, email, role, logout } = useAuth;
//   return (
//     <nav className="bg-blue-700 text-white p-4 flex justify-between items-center">
//       <div className="flex gap-4">
//         <Link className="hover:text-gray-300" to="/">
//           MovieBooking
//         </Link>
//         <Link className="hover:text-gray-300" to="/movies">
//           Movies
//         </Link>
//         <Link className="hover:text-gray-300" to="/shows">
//           Shows
//         </Link>
//         {token && role === "ADMIN" && (
//           <div className="flex gap-2 ml-4 items-center">
//             <Link className="text-sm hover:text-gray-300" to="/admin/add-movie">
//               Add Movie
//             </Link>
//             <Link
//               className="text-sm hover:text-gray-300"
//               to="/admin/add-theatre"
//             >
//               Add Theatre
//             </Link>
//             <Link className="text-sm hover:text-gray-300" to="/admin/add-show">
//               Add Show
//             </Link>
//           </div>
//         )}
//       </div>

//       <div className="flex gap-4">
//         {!token && (
//           <Link className="hover:text-gray-300" to="/login">
//             Login
//           </Link>
//         )}

//         {token && (
//           <>
//             <span className="text-sm italic">Hi, {email}</span>
//             <button
//               onClick={logout}
//               className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
//             >
//               Logout
//             </button>
//           </>
//         )}
//       </div>
//     </nav>
//   );
// }

// export default Navbar;

// import { Link, useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// const Navbar = () => {
//   const { token, email, role, logout, userId } = useAuth();
//   const navigate = useNavigate();

//   return (
//     <nav className="bg-blue-700 text-white p-4 flex justify-between items-center">
//       <div className="flex gap-4">
//         <Link className="hover:text-gray-300" to="/">
//           Home
//         </Link>

//         {token && (
//           <>
//             <Link className="hover:text-gray-300" to="/movies">
//               Movies
//             </Link>
//             <Link className="hover:text-gray-300" to="/shows">
//               Shows
//             </Link>

//             {/* Booking history */}
//             <Link
//               className="hover:text-gray-300"
//               to={`/bookings/user/${userId}`}
//             >
//               My Bookings
//             </Link>
//           </>
//         )}

//         {/* Admin section */}
//         {token && role === "ADMIN" && (
//           <div className="flex gap-2 ml-4">
//             <Link to="/admin/add-movie">Add Movie</Link>
//             <Link to="/admin/add-theatre">Add Theatre</Link>
//             <Link to="/admin/add-show">Add Show</Link>
//           </div>
//         )}
//       </div>

//       <div className="flex gap-4">
//         {!token ? (
//           <Link className="hover:text-gray-300" to="/login">
//             Login
//           </Link>
//         ) : (
//           <>
//             <span className="text-sm italic">
//               Hi {email} {userId && `(ID: ${userId})`}
//             </span>
//             <button
//               onClick={logout}
//               className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
//             >
//               Logout
//             </button>
//           </>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default Navbar;



import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { token, email, role, logout, userId } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="bg-blue-700 text-white p-4 flex justify-between items-center">
      <div className="flex gap-4">
        {/* Home */}
        <Link className="hover:text-gray-300" to="/">
          Home
        </Link>

        {/* Show Movies & Shows only after login */}
        {token && (
          <>
            <Link className="hover:text-gray-300" to="/movies">
              Movies
            </Link>

            <Link className="hover:text-gray-300" to="/shows">
              Shows
            </Link>

            {/* My Bookings */}
            <Link
              className="hover:text-gray-300"
              to={`/bookings/user/${userId}`}
            >
              My Bookings
            </Link>
          </>
        )}

        {/* Admin section (only if admin logged in) */}
        {token && role === "ADMIN" && (
          <div className="flex gap-2 ml-4">
            <Link className="text-sm hover:text-gray-300" to="/admin/add-movie">
              Add Movie
            </Link>
            <Link
              className="text-sm hover:text-gray-300"
              to="/admin/add-theatre"
            >
              Add Theatre
            </Link>
            <Link className="text-sm hover:text-gray-300" to="/admin/add-show">
              Add Show
            </Link>
          </div>
        )}
      </div>

      {/* Right side of navbar */}
      <div className="flex gap-4 items-center">
        {/* Register button (Only when NOT logged in) */}
        {!token && (
          <Link className="hover:text-gray-300" to="/register">
            Register
          </Link>
        )}

        {/* Login button (Only when NOT logged in) */}
        {!token && (
          <Link className="hover:text-gray-300" to="/login">
            Login
          </Link>
        )}

        {/* When logged in → show user info + logout */}
        {token && (
          <>
            <span className="text-sm italic">
              Hi {email} {userId && `(ID: ${userId})`}
            </span>

            <button
              onClick={logout}
              className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
