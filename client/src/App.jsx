import { Navigate, Route, Routes } from 'react-router-dom';
import Portfolio from './pages/Portfolio.jsx';
import AdminLogin from './pages/AdminLogin.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import { useAuth } from './context/AuthContext.jsx';

function Protected({ children }) {
  const { isAuthenticated, checking } = useAuth();
  if (checking) {
    return <div className="boot-loader"><div className="loader-ring" /> Checking session…</div>;
  }
  return isAuthenticated ? children : <Navigate to="/admin/login" replace />;
}

function LoginRoute() {
  const { isAuthenticated, checking } = useAuth();
  if (checking) return <div className="boot-loader"><div className="loader-ring" /> Checking session…</div>;
  return isAuthenticated ? <Navigate to="/admin" replace /> : <AdminLogin />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Portfolio />} />
      <Route path="/admin/login" element={<LoginRoute />} />
      <Route path="/admin" element={<Protected><AdminDashboard /></Protected>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
