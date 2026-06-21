import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import api from '../services/api.js';

export default function Categories() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ categoryName: '', description: '' });
  const [editing, setEditing] = useState(null);

  const load = () => api.get('/categories').then((response) => setItems(response.data));
  useEffect(() => { load(); }, []);

  const submit = async (event) => {
    event.preventDefault();
    if (editing) {
      await api.put(`/categories/${editing}`, form);
      toast.success('Category updated');
    } else {
      await api.post('/categories', form);
      toast.success('Category added');
    }
    setForm({ categoryName: '', description: '' });
    setEditing(null);
    load();
  };

  const edit = (item) => {
    setEditing(item.id);
    setForm({ categoryName: item.categoryName, description: item.description || '' });
  };

  const remove = async (id) => {
    await api.delete(`/categories/${id}`);
    toast.success('Category deleted');
    load();
  };

  return (
    <>
      <h4 className="mb-3">Categories</h4>
      <form className="table-card p-3 mb-3" onSubmit={submit}>
        <div className="row g-2">
          <div className="col-md-4"><input className="form-control" placeholder="Category name" value={form.categoryName} onChange={(e) => setForm({ ...form, categoryName: e.target.value })} required /></div>
          <div className="col-md-6"><input className="form-control" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
          <div className="col-md-2"><button className="btn btn-primary w-100">{editing ? 'Update' : 'Add'}</button></div>
        </div>
      </form>
      <div className="table-card p-3 table-responsive">
        <table className="table table-hover align-middle">
          <thead><tr><th>Name</th><th>Description</th><th></th></tr></thead>
          <tbody>{items.map((item) => <tr key={item.id}><td>{item.categoryName}</td><td>{item.description}</td><td className="text-end"><button className="btn btn-sm btn-outline-primary me-2" onClick={() => edit(item)}>Edit</button><button className="btn btn-sm btn-outline-danger" onClick={() => remove(item.id)}>Delete</button></td></tr>)}</tbody>
        </table>
      </div>
    </>
  );
}
