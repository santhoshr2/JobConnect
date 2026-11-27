import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = ({ allowedRoles }) => {
  const token = localStorage.getItem("jobconnect_token");
  const user = JSON.parse(localStorage.getItem("jobconnect_user") || "null");

  // Check Login
  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  // Check User Role
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
