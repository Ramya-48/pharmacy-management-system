import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  return (
    <header className="topbar px-3 px-lg-4 py-3 d-flex justify-content-between align-items-center">
      <div>
        <div className="fw-semibold">Smart Pharmacy</div>
        <small className="text-muted">Medicine Management System</small>
      </div>
      <div className="d-flex align-items-center gap-3">
        <span className="badge text-bg-primary">{user?.role}</span>
        <span className="small text-muted d-none d-md-inline">{user?.name}</span>
        <button className="btn btn-outline-danger btn-sm" onClick={logout}>Logout</button>
      </div>
    </header>
  );
}
