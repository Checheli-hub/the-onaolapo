import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AdminContext } from "../../context/AdminContext";

function ProtectedRoute({ children }) {
  const { admin, authLoading } = useContext(AdminContext);

  if (authLoading) {
    return <p>Checking authentication...</p>;
  }

  if (!admin) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
