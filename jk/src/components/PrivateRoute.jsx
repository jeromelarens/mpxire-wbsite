// PrivateRoute.jsx
import { Navigate } from "react-router-dom";
import { ShieldAlert } from 'lucide-react';

export default function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  // Token illa OR role admin illa → logout
  if (!token || user?.role !== "admin") {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    return (
      <Navigate 
        to="/login" 
        replace 
        state={{ 
          from: window.location.pathname,
          message: "Access Denied: Admin credentials required" 
        }} 
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      {children}
    </div>
  );
}