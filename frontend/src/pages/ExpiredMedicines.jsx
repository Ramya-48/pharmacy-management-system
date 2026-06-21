import { useEffect, useState } from 'react';
import api from '../services/api.js';

export default function ExpiredMedicines() {
  const [items, setItems] = useState([]);
  useEffect(() => { api.get('/medicines/expired').then((response) => setItems(response.data)); }, []);
  return (
    <>
      <h4 className="mb-3">Expired Medicines</h4>
      <div className="table-card p-3 table-responsive">
        <table className="table table-hover align-middle">
          <thead><tr><th>Medicine</th><th>Batch</th><th>Quantity</th><th>Expiry</th><th>Supplier</th></tr></thead>
          <tbody>{items.map((item) => <tr key={item.id}><td>{item.medicineName}</td><td>{item.batchNumber}</td><td>{item.quantity}</td><td><span className="badge text-bg-danger">{item.expiryDate}</span></td><td>{item.supplierName}</td></tr>)}</tbody>
        </table>
      </div>
    </>
  );
}
