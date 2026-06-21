import { useEffect, useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import InvoiceTable from '../components/InvoiceTable.jsx';
import api from '../services/api.js';
import { downloadInvoicePdf } from '../utils/pdf.js';

export default function Invoices() {
  const [medicines, setMedicines] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [selected, setSelected] = useState(null);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [items, setItems] = useState([{ medicineId: '', quantity: 1 }]);

  const load = () => {
    Promise.all([api.get('/medicines'), api.get('/invoices')]).then(([med, inv]) => {
      setMedicines(med.data);
      setInvoices(inv.data);
    });
  };

  useEffect(() => { load(); }, []);

  const total = useMemo(() => items.reduce((sum, item) => {
    const medicine = medicines.find((entry) => entry.id === Number(item.medicineId));
    return sum + (medicine ? Number(medicine.price) * Number(item.quantity || 0) : 0);
  }, 0), [items, medicines]);

  const changeItem = (index, field, value) => {
    setItems(items.map((item, itemIndex) => itemIndex === index ? { ...item, [field]: value } : item));
  };

  const addItem = () => setItems([...items, { medicineId: '', quantity: 1 }]);
  const removeItem = (index) => setItems(items.filter((_, itemIndex) => itemIndex !== index));

  const submit = async (event) => {
    event.preventDefault();
    const payload = {
      customerName,
      customerPhone,
      items: items.map((item) => ({ medicineId: Number(item.medicineId), quantity: Number(item.quantity) }))
    };
    const { data } = await api.post('/invoices', payload);
    toast.success('Invoice generated');
    setSelected(data);
    setCustomerName('');
    setCustomerPhone('');
    setItems([{ medicineId: '', quantity: 1 }]);
    load();
  };

  return (
    <>
      <h4 className="mb-3">Invoices</h4>
      <div className="row g-3">
        <div className="col-xl-7">
          <form className="table-card p-3" onSubmit={submit}>
            <h5>Generate Invoice</h5>
            <div className="row g-2 mb-3">
              <div className="col-md-6"><input className="form-control" placeholder="Customer name" value={customerName} onChange={(e) => setCustomerName(e.target.value)} required /></div>
              <div className="col-md-6"><input className="form-control" placeholder="Customer phone" value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} required /></div>
            </div>
            {items.map((item, index) => (
              <div className="row g-2 mb-2" key={index}>
                <div className="col-md-7">
                  <select className="form-select" value={item.medicineId} onChange={(e) => changeItem(index, 'medicineId', e.target.value)} required>
                    <option value="">Select medicine</option>
                    {medicines.map((medicine) => (
                      <option key={medicine.id} value={medicine.id}>{medicine.medicineName} | Stock {medicine.quantity} | ₹{Number(medicine.price).toFixed(2)}</option>
                    ))}
                  </select>
                </div>
                <div className="col-md-3"><input className="form-control" type="number" min="1" value={item.quantity} onChange={(e) => changeItem(index, 'quantity', e.target.value)} required /></div>
                <div className="col-md-2"><button className="btn btn-outline-danger w-100" type="button" onClick={() => removeItem(index)} disabled={items.length === 1}>Remove</button></div>
              </div>
            ))}
            <div className="d-flex justify-content-between align-items-center mt-3">
              <button className="btn btn-outline-primary" type="button" onClick={addItem}>Add Item</button>
              <strong>Total: ₹{total.toFixed(2)}</strong>
            </div>
            <button className="btn btn-primary mt-3" type="submit">Generate Invoice</button>
          </form>
        </div>
        <div className="col-xl-5">
          <div className="table-card p-3">
            <div className="d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Invoice Preview</h5>
              {selected && <button className="btn btn-sm btn-outline-success" onClick={() => downloadInvoicePdf(selected)}>Download PDF</button>}
            </div>
            {selected ? (
              <div className="mt-3">
                <div className="small text-muted">{selected.invoiceNumber}</div>
                <div className="fw-semibold">{selected.customerName}</div>
                <InvoiceTable invoice={selected} />
                <div className="text-end fw-bold">₹{Number(selected.totalAmount).toFixed(2)}</div>
              </div>
            ) : <p className="text-muted mt-3">Generated invoices appear here.</p>}
          </div>
        </div>
      </div>
      <div className="table-card p-3 mt-3 table-responsive">
        <h5>Invoice History</h5>
        <table className="table table-hover align-middle">
          <thead><tr><th>Invoice</th><th>Customer</th><th>Phone</th><th>Total</th><th>Date</th><th></th></tr></thead>
          <tbody>{invoices.map((invoice) => <tr key={invoice.id}><td>{invoice.invoiceNumber}</td><td>{invoice.customerName}</td><td>{invoice.customerPhone}</td><td>₹{Number(invoice.totalAmount).toFixed(2)}</td><td>{new Date(invoice.invoiceDate).toLocaleString()}</td><td className="text-end"><button className="btn btn-sm btn-outline-primary" onClick={() => setSelected(invoice)}>View</button></td></tr>)}</tbody>
        </table>
      </div>
    </>
  );
}
