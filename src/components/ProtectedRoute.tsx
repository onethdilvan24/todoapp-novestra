import { Navigate } from 'react-router-dom';
import { ReactNode } from 'react';

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const user = localStorage.getItem('novestra_user');
  if (!user) return <Navigate to="/" replace />;
  return <>{children}</>;
}
