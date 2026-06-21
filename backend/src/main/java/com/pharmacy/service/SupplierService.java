package com.pharmacy.service;

import com.pharmacy.dto.SupplierRequest;
import com.pharmacy.dto.SupplierResponse;

import java.util.List;

public interface SupplierService {
    SupplierResponse create(SupplierRequest request);
    List<SupplierResponse> findAll();
    SupplierResponse findById(Long id);
    SupplierResponse update(Long id, SupplierRequest request);
    void delete(Long id);
}
