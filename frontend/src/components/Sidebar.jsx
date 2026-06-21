import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Sidebar() {
  const { isAdmin } = useAuth();
  return (
    <aside className="sidebar p-3">
      <h5 className="mb-4">Pharmacy</h5>
      <nav>
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/medicines">Medicines</NavLink>
        {isAdmin && <NavLink to="/categories">Categories</NavLink>}
        {isAdmin && <NavLink to="/suppliers">Suppliers</NavLink>}
        <NavLink to="/invoices">Invoices</NavLink>
        <NavLink to="/sales">Sales</NavLink>
        <NavLink to="/low-stock">Low Stock</NavLink>
        <NavLink to="/expired">Expired Medicines</NavLink>
      </nav>
    </aside>
  );
}
