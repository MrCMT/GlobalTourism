import { Navigate, useLocation } from 'react-router-dom';
import { type ReactNode } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { LoadingState } from '../common/States';

export function RequireAuth({ children }: { children: ReactNode }) {
  const { session, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <LoadingState label="Checking your session…" />;
  }

  if (!session) {
    return <Navigate to="/auth/sign-in" state={{ from: location.pathname }} replace />;
  }

  return <>{children}</>;
}
