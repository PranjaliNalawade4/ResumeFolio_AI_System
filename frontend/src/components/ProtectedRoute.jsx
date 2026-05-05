import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem("access_token");

  const isValid = token && token !== "undefined" && token !== "null";

  if (!isValid) {
    return <Navigate to="/login" replace />;
  }

  return children;
}