package com.pharmacy.service.impl;

import com.pharmacy.dto.SupplierRequest;
import com.pharmacy.dto.SupplierResponse;
import com.pharmacy.entity.Supplier;
import com.pharmacy.exception.DuplicateResourceException;
import com.pharmacy.exception.ResourceNotFoundException;
import com.pharmacy.repository.SupplierRepository;
import com.pharmacy.service.SupplierService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SupplierServiceImpl implements SupplierService {
    private final SupplierRepository supplierRepository;

    @Override
    public SupplierResponse create(SupplierRequest request) {
        if (supplierRepository.existsByEmailIgnoreCase(request.getEmail())) {
            throw new DuplicateResourceException("Supplier email already exists");
        }
        return map(supplierRepository.save(Supplier.builder()
                .supplierName(request.getSupplierName())
                .phone(request.getPhone())
                .email(request.getEmail())
                .address(request.getAddress())
                .build()));
    }

    @Override
    public List<SupplierResponse> findAll() {
        return supplierRepository.findAll().stream().map(this::map).toList();
    }

    @Override
    public SupplierResponse findById(Long id) {
        return map(find(id));
    }

    @Override
    public SupplierResponse update(Long id, SupplierRequest request) {
        Supplier supplier = find(id);
        supplier.setSupplierName(request.getSupplierName());
        supplier.setPhone(request.getPhone());
        supplier.setEmail(request.getEmail());
        supplier.setAddress(request.getAddress());
        return map(supplierRepository.save(supplier));
    }

    @Override
    public void delete(Long id) {
        supplierRepository.delete(find(id));
    }

    private Supplier find(Long id) {
        return supplierRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Supplier not found"));
    }

    private SupplierResponse map(Supplier supplier) {
        return SupplierResponse.builder()
                .id(supplier.getId())
                .supplierName(supplier.getSupplierName())
                .phone(supplier.getPhone())
                .email(supplier.getEmail())
                .address(supplier.getAddress())
                .build();
    }
}
