import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import AppRoutes from './routes/AppRoutes';
import { NotesProvider } from './context/NotesContext';
import './App.css';

// Wrapper that injects NotesProvider only for authenticated routes
export function ProtectedShell() {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <div className="app-loading"><span className="app-loading__spinner" /></div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return (
    <NotesProvider>
      <Outlet />
    </NotesProvider>
  );
}

// Wrapper for public routes (e.g., login, register) to redirect if already authenticated
export function PublicShell() {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <div className="app-loading"><span className="app-loading__spinner" /></div>;
  if (isAuthenticated) return <Navigate to="/dashboard" replace />;
  return <Outlet />;
}

function App() {
  return <AppRoutes />;
}

export default App;