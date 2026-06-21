import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import api from '../services/api.js';

const empty = { supplierName: '', phone: '', email: '', address: '' };

export default function Suppliers() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);

  const load = () => api.get('/suppliers').then((response) => setItems(response.data));
  useEffect(() => { load(); }, []);

  const submit = async (event) => {
    event.preventDefault();
    if (editing) {
      await api.put(`/suppliers/${editing}`, form);
      toast.success('Supplier updated');
    } else {
      await api.post('/suppliers', form);
      toast.success('Supplier added');
    }
    setForm(empty);
    setEditing(null);
    load();
  };

  const edit = (item) => {
    setEditing(item.id);
    setForm(item);
  };

  const remove = async (id) => {
    await api.delete(`/suppliers/${id}`);
    toast.success('Supplier deleted');
    load();
  };

  const change = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  return (
    <>
      <h4 className="mb-3">Suppliers</h4>
      <form className="table-card p-3 mb-3" onSubmit={submit}>
        <div className="row g-2">
          <div className="col-md-3"><input className="form-control" name="supplierName" placeholder="Supplier name" value={form.supplierName} onChange={change} required /></div>
          <div className="col-md-2"><input className="form-control" name="phone" placeholder="Phone" value={form.phone} onChange={change} required /></div>
          <div className="col-md-3"><input className="form-control" name="email" type="email" placeholder="Email" value={form.email} onChange={change} required /></div>
          <div className="col-md-3"><input className="form-control" name="address" placeholder="Address" value={form.address} onChange={change} required /></div>
          <div className="col-md-1"><button className="btn btn-primary w-100">{editing ? 'Save' : 'Add'}</button></div>
        </div>
      </form>
      <div className="table-card p-3 table-responsive">
        <table className="table table-hover align-middle">
          <thead><tr><th>Name</th><th>Phone</th><th>Email</th><th>Address</th><th></th></tr></thead>
          <tbody>{items.map((item) => <tr key={item.id}><td>{item.supplierName}</td><td>{item.phone}</td><td>{item.email}</td><td>{item.address}</td><td className="text-end"><button className="btn btn-sm btn-outline-primary me-2" onClick={() => edit(item)}>Edit</button><button className="btn btn-sm btn-outline-danger" onClick={() => remove(item.id)}>Delete</button></td></tr>)}</tbody>
        </table>
      </div>
    </>
  );
}
