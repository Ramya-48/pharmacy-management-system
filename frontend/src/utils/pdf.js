import jsPDF from 'jspdf';
import 'jspdf-autotable';

export function downloadInvoicePdf(invoice) {
  const doc = new jsPDF();
  doc.setFontSize(16);
  doc.text('Smart Pharmacy Invoice', 14, 18);
  doc.setFontSize(10);
  doc.text(`Invoice: ${invoice.invoiceNumber}`, 14, 28);
  doc.text(`Customer: ${invoice.customerName}`, 14, 35);
  doc.text(`Phone: ${invoice.customerPhone}`, 14, 42);
  doc.autoTable({
    startY: 50,
    head: [['Medicine', 'Quantity', 'Price', 'Total']],
    body: invoice.items.map((item) => [
      item.medicineName,
      item.quantity,
      Number(item.price).toFixed(2),
      Number(item.total).toFixed(2)
    ])
  });
  doc.text(`Total Amount: ${Number(invoice.totalAmount).toFixed(2)}`, 14, doc.lastAutoTable.finalY + 12);
  doc.save(`${invoice.invoiceNumber}.pdf`);
}
