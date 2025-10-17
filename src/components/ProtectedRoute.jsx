// src/components/ProtectedRoute.jsx
import { Navigate } from "react-router-dom";
import { isAuthed } from "../lib/auth";

export default function ProtectedRoute({ children, role }) {
  if (!isAuthed(role)) {
    // kalau admin minta akses tapi belum login admin → ke /admin/login
    if (role === "admin") return <Navigate to="/admin/login" replace />;
    // selain itu → ke /login user
    return <Navigate to="/login" replace />;
  }
  return children;
}
