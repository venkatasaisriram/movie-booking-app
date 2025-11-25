// import { useState } from "react";
// import { useAuth } from "../context/AuthContext";
// import { useNavigate } from "react-router-dom";
// import api from "../api/axios";

// const Login = () => {
//   const [email, setEmail] = useState("")
//   const [password, setPassword] = useState("")
//   const [errorMsg, setErrorMsg] = useState("")
//   const {login} = useAuth()
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const response = await api.post("/api/auth/login", {email, password})
//       const token = response.data;
//       login(token)
//       navigate("/movies")
//     } catch (err) {
//       setErrorMsg("Invalid email or password");
//     }
//   }
//   const handleRegister = () => {
//     navigate("/register")
//   }
//   return (
//     <>
//       <div className="flex justify-center items-center min-h-screen bg-gray-100">
//         <div className="bg-white p-6 rounded-lg shadow-md w-80">
//           <h1 className="text-xl font-bold mb-4 text-center">Sign in to your account</h1>
//           {errorMsg && <p className="text-red-500 text-sm mb-3">{errorMsg}</p>}
//           <label htmlFor="input" className="text-sm font-semibold mb-1">
//             Email
//           </label>
//           <input
//             type="text"
//             className="border rounded w-full p-2 mb-3 mt-1"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />
//           <label htmlFor="input" className="text-sm font-semibold mb-1">
//             Password
//           </label>
//           <input
//             type="password"
//             className="border rounded w-full p-2 mb-3 mt-1"
//             onChange={(e) => setPassword(e.target.value)}
//             value={password}
//           />
//           <div>
//             <button
//               onClick={handleSubmit}
//               className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700"
//             >
//               Login
//             </button>
//           </div>
//           <p className="text-center text-xs mt-2">not registered? <button onClick={handleRegister} className="text-blue-600 font-semibold">Register</button></p>
//         </div>
//       </div>
//     </>
//   );
// }
 
// export default Login

import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post("/api/auth/login", { email, password });
      const token = response.data;
      login(token);
      navigate("/");
    } catch (err) {
      setErrorMsg("Invalid email or password");
    }
  };

  const handleRegister = () => {
    navigate("/register");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-6 rounded-lg shadow-md w-80">
        <h1 className="text-xl font-bold mb-4 text-center">
          Sign in to your account
        </h1>

        {errorMsg && <p className="text-red-500 text-sm mb-3">{errorMsg}</p>}

        <label className="text-sm font-semibold mb-1">Email</label>
        <input
          type="text"
          className="border rounded w-full p-2 mb-3 mt-1"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label className="text-sm font-semibold mb-1">Password</label>

        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            className="border rounded w-full p-2 mb-3 mt-1"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
          />
          <span
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-3 cursor-pointer text-sm text-blue-600"
          >
            {showPassword ? "Hide" : "Show"}
          </span>
        </div>

        <button
          onClick={handleSubmit}
          className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700"
        >
          Login
        </button>

        <p className="text-center text-xs mt-2">
          Not registered?{" "}
          <button
            onClick={handleRegister}
            className="text-blue-600 font-semibold"
          >
            Register
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
