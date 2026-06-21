package com.pharmacy.service.impl;

import com.pharmacy.dto.InvoiceRequest;
import com.pharmacy.dto.InvoiceResponse;
import com.pharmacy.entity.Invoice;
import com.pharmacy.entity.InvoiceItem;
import com.pharmacy.entity.Medicine;
import com.pharmacy.entity.Sale;
import com.pharmacy.exception.InsufficientStockException;
import com.pharmacy.exception.ResourceNotFoundException;
import com.pharmacy.repository.InvoiceRepository;
import com.pharmacy.repository.MedicineRepository;
import com.pharmacy.repository.SaleRepository;
import com.pharmacy.service.InvoiceService;
import com.pharmacy.util.InvoiceNumberGenerator;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class InvoiceServiceImpl implements InvoiceService {
    private final InvoiceRepository invoiceRepository;
    private final MedicineRepository medicineRepository;
    private final SaleRepository saleRepository;
    private final InvoiceNumberGenerator invoiceNumberGenerator;

    @Override
    @Transactional
    public InvoiceResponse create(InvoiceRequest request) {
        Invoice invoice = Invoice.builder()
                .invoiceNumber(invoiceNumberGenerator.generate())
                .customerName(request.getCustomerName())
                .customerPhone(request.getCustomerPhone())
                .totalAmount(BigDecimal.ZERO)
                .items(new ArrayList<>())
                .build();

        BigDecimal total = BigDecimal.ZERO;
        for (InvoiceRequest.Item itemRequest : request.getItems()) {
            Medicine medicine = medicineRepository.findById(itemRequest.getMedicineId())
                    .orElseThrow(() -> new ResourceNotFoundException("Medicine not found"));
            if (medicine.getQuantity() < itemRequest.getQuantity()) {
                throw new InsufficientStockException("Insufficient stock for " + medicine.getMedicineName());
            }
            medicine.setQuantity(medicine.getQuantity() - itemRequest.getQuantity());
            medicineRepository.save(medicine);

            BigDecimal lineTotal = medicine.getPrice().multiply(BigDecimal.valueOf(itemRequest.getQuantity()));
            total = total.add(lineTotal);
            invoice.getItems().add(InvoiceItem.builder()
                    .invoice(invoice)
                    .medicine(medicine)
                    .quantity(itemRequest.getQuantity())
                    .price(medicine.getPrice())
                    .build());
            saleRepository.save(Sale.builder()
                    .medicine(medicine)
                    .quantity(itemRequest.getQuantity())
                    .unitPrice(medicine.getPrice())
                    .totalPrice(lineTotal)
                    .build());
        }
        invoice.setTotalAmount(total);
        return map(invoiceRepository.save(invoice));
    }

    @Override
    public List<InvoiceResponse> findAll() {
        return invoiceRepository.findAll().stream().map(this::map).toList();
    }

    @Override
    public InvoiceResponse findById(Long id) {
        return map(invoiceRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Invoice not found")));
    }

    private InvoiceResponse map(Invoice invoice) {
        List<InvoiceResponse.Item> items = invoice.getItems().stream()
                .map(item -> InvoiceResponse.Item.builder()
                        .id(item.getId())
                        .medicineId(item.getMedicine().getId())
                        .medicineName(item.getMedicine().getMedicineName())
                        .quantity(item.getQuantity())
                        .price(item.getPrice())
                        .total(item.getPrice().multiply(BigDecimal.valueOf(item.getQuantity())))
                        .build())
                .toList();
        return InvoiceResponse.builder()
                .id(invoice.getId())
                .invoiceNumber(invoice.getInvoiceNumber())
                .customerName(invoice.getCustomerName())
                .customerPhone(invoice.getCustomerPhone())
                .totalAmount(invoice.getTotalAmount())
                .invoiceDate(invoice.getInvoiceDate())
                .items(items)
                .build();
    }
}
