import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const location = useLocation();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles.length > 0) {
    const hasRole = allowedRoles.includes(user.role) || (allowedRoles.includes('ADMIN') && user.role === 'OWNER');
    if (!hasRole) {
      if (user.role === 'OWNER' || user.role === 'ADMIN') {
        return <Navigate to="/admin/dashboard" replace />;
      }
      if (user.role === 'LAWYER') {
        return <Navigate to="/lawyer/dashboard" replace />;
      }
      return <Navigate to="/app/dashboard" replace />;
    }
  }

  return children;
};

export default ProtectedRoute;
