// src/admin/components/AdminProtectedRoute.jsx
import { Navigate } from "react-router-dom";

const AdminProtectedRoute = ({ children }) => {
  const isAdminAuthenticated = localStorage.getItem("admin-auth"); // or use auth context

  if (!isAdminAuthenticated) {
    return <Navigate to="/admin/signin" replace />;
  }

  return children;
};

export default AdminProtectedRoute;
