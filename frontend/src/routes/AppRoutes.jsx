import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import PublicLayout from '../components/layout/PublicLayout';
import ProtectedRoute from '../components/auth/ProtectedRoute';
import LoginPage from '../pages/public/LoginPage';
import RegisterPage from '../pages/public/RegisterPage';
import { publicRoutes } from './publicRoutes';
import { clientRoutes, advocateRoutes, adminRoutes } from './protectedRoutes';

const AppRoutes = () => (
  <Routes>
    <Route element={<PublicLayout />}>
      {publicRoutes.map((route) => (
        <Route key={route.path} path={route.path} element={route.element} />
      ))}
    </Route>

    <Route path="/login" element={<LoginPage />} />
    <Route path="/register" element={<RegisterPage />} />

    {clientRoutes.map((route) => (
      <Route
        key={route.path}
        path={route.path}
        element={<ProtectedRoute allowedRoles={['CLIENT']}>{route.element}</ProtectedRoute>}
      />
    ))}

    {advocateRoutes.map((route) => (
      <Route
        key={route.path}
        path={route.path}
        element={<ProtectedRoute allowedRoles={['ADVOCATE', 'LAWYER']}>{route.element}</ProtectedRoute>}
      />
    ))}
    <Route path="/lawyer/*" element={<Navigate to="/advocate/dashboard" replace />} />

    {adminRoutes.map((route) => (
      <Route
        key={route.path}
        path={route.path}
        element={<ProtectedRoute allowedRoles={['ADMIN', 'OWNER']}>{route.element}</ProtectedRoute>}
      />
    ))}

    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default AppRoutes;
