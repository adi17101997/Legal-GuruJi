import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { user, token, isAuthenticated } = useSelector((state) => state.auth);
  const location = useLocation();

  if (!isAuthenticated || !user || !token) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  if (allowedRoles.length > 0) {
    const hasRole =
      allowedRoles.includes(user.role) ||
      (allowedRoles.includes('ADMIN') && user.role === 'OWNER') ||
      (allowedRoles.includes('ADVOCATE') && user.role === 'LAWYER') ||
      (allowedRoles.includes('LAWYER') && user.role === 'ADVOCATE');
    if (!hasRole) {
      if (user.role === 'OWNER' || user.role === 'ADMIN') {
        return <Navigate to="/admin/dashboard" replace />;
      }
      if (user.role === 'LAWYER' || user.role === 'ADVOCATE') {
        return <Navigate to="/advocate/dashboard" replace />;
      }
      return <Navigate to="/app/dashboard" replace />;
    }
  }

  return children;
};

export default ProtectedRoute;
