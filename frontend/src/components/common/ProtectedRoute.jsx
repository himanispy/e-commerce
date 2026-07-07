import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

const ProtectedRoute = ({ adminOnly = false }) => {
  const { userInfo } = useSelector((state) => state.auth);

  console.log("USER INFO =", userInfo);

  if (!userInfo) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly) {
    console.log("ROLE =", userInfo?.role);
  }

  if (adminOnly && userInfo?.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;