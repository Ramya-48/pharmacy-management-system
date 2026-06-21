import { useEffect, useState } from 'react';
import api from '../services/api.js';

export default function Sales() {
  const [sales, setSales] = useState([]);
  const [view, setView] = useState('all');

  useEffect(() => {
    const path = view === 'all' ? '/sales' : `/sales/${view}`;
    api.get(path).then((response) => setSales(response.data));
  }, [view]);

  const total = sales.reduce((sum, item) => sum + Number(item.totalPrice), 0);

  return (
    <>
      <div className="d-flex flex-wrap justify-content-between gap-2 mb-3">
        <h4 className="mb-0">Sales Reports</h4>
        <div className="btn-group">
          <button className={`btn btn-sm ${view === 'all' ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => setView('all')}>All</button>
          <button className={`btn btn-sm ${view === 'today' ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => setView('today')}>Today</button>
          <button className={`btn btn-sm ${view === 'monthly' ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => setView('monthly')}>Monthly</button>
        </div>
      </div>
      <div className="table-card p-3 mb-3"><strong>Total:</strong> ₹{total.toFixed(2)}</div>
      <div className="table-card p-3 table-responsive">
        <table className="table table-hover align-middle">
          <thead><tr><th>Medicine</th><th>Qty</th><th>Unit Price</th><th>Total</th><th>Date</th></tr></thead>
          <tbody>{sales.map((item) => <tr key={item.id}><td>{item.medicineName}</td><td>{item.quantity}</td><td>₹{Number(item.unitPrice).toFixed(2)}</td><td>₹{Number(item.totalPrice).toFixed(2)}</td><td>{new Date(item.saleDate).toLocaleString()}</td></tr>)}</tbody>
        </table>
      </div>
    </>
  );
}
