import { useState } from "react"
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    try {
      const response = await api.post("/api/auth/register", {name, email, password})
      if (response.status=== 200) {
        navigate("/login");
      } 
    } catch (err) {
      setErrorMsg(err.response?.data || err.response?.data.message || "Registration Failed!!");
    }
  } 
  return (
    <>
      <div className="min-h-screen flex justify-center items-center bg-gray-100">
        <div className="bg-white p-6 rounder shadow w-80">
          <h1 className="text-center font-semibold text-xl mb-4">Register</h1>
          {errorMsg && <p className="text-red-500 text-sm mb-1">{errorMsg}</p>}
          <label htmlFor="username" className="text-sm font-semibold mb-1">
            Name
          </label>
          <input
            type="text"
            value={name}
            className="border p-2 rounded w-full mb-3"
            onChange={(e) => setName(e.target.value)}
          />
          <label htmlFor="email" className="text-sm font-semibold mb-1">
            Email
          </label>
          <input
            type="email"
            value={email}
            className="border p-2 rounded w-full mb-3"
            onChange={(e) => setEmail(e.target.value)}
          />
          <label htmlFor="password" className="text-sm font-semibold mb-1">
            Password
          </label>
          <input
            type="password"
            value={password}
            className="border p-2 rounded w-full mb-3"
            onChange={(e) => setPassword(e.target.value)}
          />
          <div>
            <button
              onClick={handleRegister}
              className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700"
            >
              Register
            </button>
          </div>
          <p className="text-center text-xs mt-2">
            Already have an account!{" "}
            <span
              className="cursor-pointer text-blue-600 font-semibold"
              onClick={() => {
                navigate("/login");
              }}
            >
              Login
            </span>
          </p>
        </div>
      </div>
    </>
  );
}

export default Register