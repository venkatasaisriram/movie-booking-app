// import { createContext } from "react";
// import { useState } from "react";
// import { useEffect } from "react";
// import { useContext } from "react";
// import { jwtDecode } from "jwt-decode";

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [token, setToken] = useState(null);
//   const [email, setEmail] = useState(null);
//   const [role, setRole] = useState(null);

//   useEffect(() => {
//     const savedToken = localStorage.getItem("token");
//     if (savedToken) {
//       login(savedToken);
//     }
//   }, []);

//   const login = (tokenFromBackend) => {
//     const decoded = jwtDecode(tokenFromBackend);

//     setToken(tokenFromBackend);
//     setEmail(decoded.sub);
//     setRole(decoded.role);

//     localStorage.setItem("token", tokenFromBackend);
//   };

//   const logout = () => {
//     setToken(null);
//     setEmail(null);
//     setRole(null);
//     localStorage.removeItem("token");
//   };

//   return (
//     <AuthContext.Provider value={{ login, logout, token, email, role }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => useContext(AuthContext);

import { createContext, useState, useEffect, useContext } from "react";
import { jwtDecode } from "jwt-decode";
import api from "../api/axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [email, setEmail] = useState(null);
  const [role, setRole] = useState(null);
  const [userId, setUserId] = useState(null);
  const [loading, setLoading] = useState(true);

  const isExpired = (token) => {
    try {
      const decoded = jwtDecode(token);
      return decoded.exp * 1000 < Date.now();
    } catch {
      return true;
    }
  };

  useEffect(() => {
    const savedToken = localStorage.getItem("token");

    if (savedToken && !isExpired(savedToken)) {
      login(savedToken);
      fetchUserId();
    } else {
      localStorage.removeItem("token");
    }

    setLoading(false);
  }, []);

  const fetchUserId = async () => {
    try {
      const res = await api.get("/api/auth/me");
      setUserId(res.data.id);
    } catch {
      setUserId(null);
    }
  };

  const login = (tokenFromBackend) => {
    const decoded = jwtDecode(tokenFromBackend);

    setToken(tokenFromBackend);
    setEmail(decoded.sub);
    setRole(decoded.role);

    localStorage.setItem("token", tokenFromBackend);

    fetchUserId(); // get id from backend
  };

  const logout = () => {
    setToken(null);
    setEmail(null);
    setRole(null);
    setUserId(null);
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider
      value={{ login, logout, token, email, role, userId, loading }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
