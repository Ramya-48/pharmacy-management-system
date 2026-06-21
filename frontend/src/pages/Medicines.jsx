import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import LoadingSpinner from '../components/LoadingSpinner.jsx';
import api from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Medicines() {
  const [medicines, setMedicines] = useState(null);
  const [keyword, setKeyword] = useState('');
  const { isAdmin } = useAuth();

  const load = () => api.get('/medicines').then((response) => setMedicines(response.data));
  useEffect(() => { load(); }, []);

  const search = async (event) => {
    event.preventDefault();
    const { data } = await api.get('/medicines/search', { params: { keyword } });
    setMedicines(data);
  };

  const remove = async (id) => {
    await api.delete(`/medicines/${id}`);
    toast.success('Medicine deleted');
    load();
  };

  if (!medicines) return <LoadingSpinner />;

  return (
    <>
      <div className="d-flex flex-wrap justify-content-between gap-2 align-items-center mb-3">
        <h4 className="mb-0">Medicines</h4>
        {isAdmin && <Link className="btn btn-primary" to="/medicines/add">Add Medicine</Link>}
      </div>
      <form className="d-flex gap-2 mb-3" onSubmit={search}>
        <input className="form-control" placeholder="Search by medicine or manufacturer" value={keyword} onChange={(event) => setKeyword(event.target.value)} />
        <button className="btn btn-outline-primary">Search</button>
      </form>
      <div className="table-card p-3 table-responsive">
        <table className="table table-hover align-middle">
          <thead><tr><th>Name</th><th>Category</th><th>Supplier</th><th>Price</th><th>Qty</th><th>Expiry</th><th></th></tr></thead>
          <tbody>
            {medicines.map((item) => (
              <tr key={item.id}>
                <td>{item.medicineName}</td>
                <td>{item.categoryName}</td>
                <td>{item.supplierName}</td>
                <td>₹{Number(item.price).toFixed(2)}</td>
                <td>{item.quantity}</td>
                <td>{item.expiryDate}</td>
                <td className="text-end">
                  {isAdmin && <Link className="btn btn-sm btn-outline-primary me-2" to={`/medicines/${item.id}/edit`}>Edit</Link>}
                  {isAdmin && <button className="btn btn-sm btn-outline-danger" onClick={() => remove(item.id)}>Delete</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
