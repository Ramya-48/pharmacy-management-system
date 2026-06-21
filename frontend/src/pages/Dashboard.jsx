import { useEffect, useState } from 'react';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import api from '../services/api.js';

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get('/dashboard').then((response) => setData(response.data));
  }, []);

  if (!data) return <LoadingSpinner />;

  const cards = [
    ['Total Medicines', data.totalMedicines],
    ['Total Categories', data.totalCategories],
    ['Total Suppliers', data.totalSuppliers],
    ["Today's Sales", `₹${Number(data.todaySales).toFixed(2)}`],
    ['Monthly Sales', `₹${Number(data.monthlySales).toFixed(2)}`],
    ['Low Stock Medicines', data.lowStockMedicines],
    ['Expired Medicines', data.expiredMedicines]
  ];

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="mb-0">Dashboard</h4>
      </div>
      <div className="row g-3">
        {cards.map(([label, value]) => (
          <div className="col-sm-6 col-xl-3" key={label}>
            <div className="card metric-card">
              <div className="card-body">
                <div className="small text-muted">{label}</div>
                <div className="h3 mb-0">{value}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="table-card p-3 mt-4">
        <h5>Inventory Analytics</h5>
        <div className="progress mb-2" role="progressbar" aria-label="Low stock ratio">
          <div className="progress-bar bg-warning" style={{ width: `${Math.min(100, (data.lowStockMedicines / Math.max(data.totalMedicines, 1)) * 100)}%` }} />
        </div>
        <div className="small text-muted">Low stock share across current inventory</div>
      </div>
    </>
  );
}
