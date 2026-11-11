import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import type { Role } from '../types';
import { StateMessage } from './StateMessage';

interface Props {
  allowedRoles?: Role[];   // kosong = cukup sudah login
}

export function ProtectedRoute({ allowedRoles }: Props) {
  const { user, isLoading } = useAuth();

  if (isLoading) return <StateMessage type="loading" message="Memeriksa sesi..." />;
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <StateMessage type="forbidden" message="Anda tidak memiliki akses ke halaman ini." />;
  }
  return <Outlet />;
}