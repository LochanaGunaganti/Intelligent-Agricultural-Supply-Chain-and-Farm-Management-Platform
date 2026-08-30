import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import Loader from './Loader';

/**
 * ProtectedRoute wraps any route that requires authentication.
 *
 * Props:
 *   allowedRoles  — array of roles allowed to access this route (optional)
 *   children      — the page component to render
 *
 * Behaviour:
 *   1. Show loader while session is being restored
 *   2. Redirect to /login if not authenticated
 *   3. Redirect to their own dashboard if role doesn't match allowedRoles
 *   4. Render children if all checks pass
 */
const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { isAuthenticated, loading, userRole, getDashboardPath } = useAuth();
  const location = useLocation();

  if (loading) {
    return <Loader fullPage />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(userRole)) {
    // User is authenticated but wrong role — send them to their own dashboard
    return <Navigate to={getDashboardPath()} replace />;
  }

  return children;
};

export default ProtectedRoute;
