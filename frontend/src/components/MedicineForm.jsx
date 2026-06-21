import { useEffect, useState } from 'react';
import api from '../services/api.js';

const empty = {
  medicineName: '',
  categoryId: '',
  supplierId: '',
  manufacturer: '',
  batchNumber: '',
  price: '',
  quantity: '',
  expiryDate: '',
  description: ''
};

export default function MedicineForm({ initialValue, onSubmit, submitLabel }) {
  const [form, setForm] = useState(empty);
  const [categories, setCategories] = useState([]);
  const [suppliers, setSuppliers] = useState([]);

  useEffect(() => {
    if (initialValue) {
      setForm({
        medicineName: initialValue.medicineName || '',
        categoryId: initialValue.categoryId || '',
        supplierId: initialValue.supplierId || '',
        manufacturer: initialValue.manufacturer || '',
        batchNumber: initialValue.batchNumber || '',
        price: initialValue.price || '',
        quantity: initialValue.quantity ?? '',
        expiryDate: initialValue.expiryDate || '',
        description: initialValue.description || ''
      });
    }
  }, [initialValue]);

  useEffect(() => {
    Promise.all([api.get('/categories'), api.get('/suppliers')]).then(([cat, sup]) => {
      setCategories(cat.data);
      setSuppliers(sup.data);
    });
  }, []);

  const change = (event) => setForm({ ...form, [event.target.name]: event.target.value });
  const submit = (event) => {
    event.preventDefault();
    onSubmit({
      ...form,
      categoryId: Number(form.categoryId),
      supplierId: Number(form.supplierId),
      price: Number(form.price),
      quantity: Number(form.quantity)
    });
  };

  return (
    <form className="table-card p-3" onSubmit={submit}>
      <div className="row g-3">
        <div className="col-md-6">
          <label className="form-label">Medicine Name</label>
          <input className="form-control" name="medicineName" value={form.medicineName} onChange={change} required />
        </div>
        <div className="col-md-3">
          <label className="form-label">Category</label>
          <select className="form-select" name="categoryId" value={form.categoryId} onChange={change} required>
            <option value="">Select</option>
            {categories.map((item) => <option key={item.id} value={item.id}>{item.categoryName}</option>)}
          </select>
        </div>
        <div className="col-md-3">
          <label className="form-label">Supplier</label>
          <select className="form-select" name="supplierId" value={form.supplierId} onChange={change} required>
            <option value="">Select</option>
            {suppliers.map((item) => <option key={item.id} value={item.id}>{item.supplierName}</option>)}
          </select>
        </div>
        <div className="col-md-4">
          <label className="form-label">Manufacturer</label>
          <input className="form-control" name="manufacturer" value={form.manufacturer} onChange={change} required />
        </div>
        <div className="col-md-4">
          <label className="form-label">Batch Number</label>
          <input className="form-control" name="batchNumber" value={form.batchNumber} onChange={change} required />
        </div>
        <div className="col-md-2">
          <label className="form-label">Price</label>
          <input className="form-control" name="price" type="number" min="0.01" step="0.01" value={form.price} onChange={change} required />
        </div>
        <div className="col-md-2">
          <label className="form-label">Quantity</label>
          <input className="form-control" name="quantity" type="number" min="0" value={form.quantity} onChange={change} required />
        </div>
        <div className="col-md-4">
          <label className="form-label">Expiry Date</label>
          <input className="form-control" name="expiryDate" type="date" value={form.expiryDate} onChange={change} required />
        </div>
        <div className="col-md-8">
          <label className="form-label">Description</label>
          <input className="form-control" name="description" value={form.description} onChange={change} />
        </div>
      </div>
      <button className="btn btn-primary mt-3" type="submit">{submitLabel}</button>
    </form>
  );
}
