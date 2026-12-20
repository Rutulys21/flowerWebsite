import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { isPrisijunges, isAdmin } = useAuth();
  const location = useLocation();

  if (!isPrisijunges) {
    return <Navigate to="/prisijungti" replace state={{ from: location }} />;
  }

  if (adminOnly && !isAdmin) {
    return <Navigate to="/" replace />;
  }

  return children;
}
