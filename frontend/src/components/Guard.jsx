import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Guard() {
  const { user, loading } = useAuth();
  if (loading)
     return <div className="loading">Loading workspace…</div>;
  return user ? <Outlet/> : <Navigate to="/login" replace/>;
}
