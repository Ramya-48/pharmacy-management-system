import { useEffect, useState } from 'react';
import api from '../services/api.js';

export default function LowStock() {
  const [items, setItems] = useState([]);
  useEffect(() => { api.get('/medicines/low-stock').then((response) => setItems(response.data)); }, []);
  return (
    <>
      <h4 className="mb-3">Low Stock Alerts</h4>
      <div className="table-card p-3 table-responsive">
        <table className="table table-hover align-middle">
          <thead><tr><th>Medicine</th><th>Category</th><th>Supplier</th><th>Quantity</th><th>Expiry</th></tr></thead>
          <tbody>{items.map((item) => <tr key={item.id}><td>{item.medicineName}</td><td>{item.categoryName}</td><td>{item.supplierName}</td><td><span className="badge text-bg-warning">{item.quantity}</span></td><td>{item.expiryDate}</td></tr>)}</tbody>
        </table>
      </div>
    </>
  );
}
