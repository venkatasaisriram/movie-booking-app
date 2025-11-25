import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/**
 * ProtectedRoute
 * props:
 *  - children: element to render if allowed
 *  - allowedRoles: array (e.g. ["ADMIN"]) optionally
 */
const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { token, role } = useAuth();

  // not logged in:
  if (!token) return <Navigate to="/login" replace />;

  // if role restriction exists:
  if (allowedRoles.length > 0 && !allowedRoles.includes(role)) {
    return <Navigate to="/403" replace />;
  }

  return children;
};

export default ProtectedRoute;
