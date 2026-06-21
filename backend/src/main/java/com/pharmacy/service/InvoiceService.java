package com.pharmacy.service;

import com.pharmacy.dto.InvoiceRequest;
import com.pharmacy.dto.InvoiceResponse;

import java.util.List;

public interface InvoiceService {
    InvoiceResponse create(InvoiceRequest request);
    List<InvoiceResponse> findAll();
    InvoiceResponse findById(Long id);
}
