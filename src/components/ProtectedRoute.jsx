import { Navigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

// Wraps private routes — redirects to /login if not authenticated
export default function ProtectedRoute({ children }) {
  const { user } = useApp();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}