export default function InvoiceTable({ invoice }) {
  if (!invoice) return null;
  return (
    <div className="table-responsive">
      <table className="table table-sm align-middle">
        <thead>
          <tr>
            <th>Medicine</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {invoice.items?.map((item) => (
            <tr key={item.id || item.medicineId}>
              <td>{item.medicineName}</td>
              <td>{item.quantity}</td>
              <td>₹{Number(item.price).toFixed(2)}</td>
              <td>₹{Number(item.total).toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
