import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Navbar from './Navbar.jsx';
import Sidebar from './Sidebar.jsx';
import Footer from './Footer.jsx';

export default function ProtectedRoute() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="content-area d-flex flex-column">
        <Navbar />
        <main className="p-3 p-lg-4 flex-grow-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}
