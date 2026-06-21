package com.pharmacy.service.impl;

import com.pharmacy.dto.MedicineRequest;
import com.pharmacy.dto.MedicineResponse;
import com.pharmacy.entity.Category;
import com.pharmacy.entity.Medicine;
import com.pharmacy.entity.Supplier;
import com.pharmacy.exception.ResourceNotFoundException;
import com.pharmacy.repository.CategoryRepository;
import com.pharmacy.repository.MedicineRepository;
import com.pharmacy.repository.SupplierRepository;
import com.pharmacy.service.MedicineService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class MedicineServiceImpl implements MedicineService {
    private final MedicineRepository medicineRepository;
    private final CategoryRepository categoryRepository;
    private final SupplierRepository supplierRepository;

    @Override
    public MedicineResponse create(MedicineRequest request) {
        return map(medicineRepository.save(build(new Medicine(), request)));
    }

    @Override
    public List<MedicineResponse> findAll() {
        return medicineRepository.findAll().stream().map(this::map).toList();
    }

    @Override
    public MedicineResponse findById(Long id) {
        return map(find(id));
    }

    @Override
    public MedicineResponse update(Long id, MedicineRequest request) {
        return map(medicineRepository.save(build(find(id), request)));
    }

    @Override
    public void delete(Long id) {
        medicineRepository.delete(find(id));
    }

    @Override
    public List<MedicineResponse> search(String keyword) {
        String value = keyword == null ? "" : keyword;
        return medicineRepository
                .findByMedicineNameContainingIgnoreCaseOrManufacturerContainingIgnoreCase(value, value)
                .stream().map(this::map).toList();
    }

    @Override
    public List<MedicineResponse> lowStock() {
        return medicineRepository.findByQuantityLessThan(10).stream().map(this::map).toList();
    }

    @Override
    public List<MedicineResponse> expired() {
        return medicineRepository.findByExpiryDateBefore(LocalDate.now()).stream().map(this::map).toList();
    }

    private Medicine build(Medicine medicine, MedicineRequest request) {
        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found"));
        Supplier supplier = supplierRepository.findById(request.getSupplierId())
                .orElseThrow(() -> new ResourceNotFoundException("Supplier not found"));
        medicine.setMedicineName(request.getMedicineName());
        medicine.setCategory(category);
        medicine.setSupplier(supplier);
        medicine.setManufacturer(request.getManufacturer());
        medicine.setBatchNumber(request.getBatchNumber());
        medicine.setPrice(request.getPrice());
        medicine.setQuantity(request.getQuantity());
        medicine.setExpiryDate(request.getExpiryDate());
        medicine.setDescription(request.getDescription());
        return medicine;
    }

    private Medicine find(Long id) {
        return medicineRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Medicine not found"));
    }

    private MedicineResponse map(Medicine medicine) {
        return MedicineResponse.builder()
                .id(medicine.getId())
                .medicineName(medicine.getMedicineName())
                .categoryId(medicine.getCategory().getId())
                .categoryName(medicine.getCategory().getCategoryName())
                .supplierId(medicine.getSupplier().getId())
                .supplierName(medicine.getSupplier().getSupplierName())
                .manufacturer(medicine.getManufacturer())
                .batchNumber(medicine.getBatchNumber())
                .price(medicine.getPrice())
                .quantity(medicine.getQuantity())
                .expiryDate(medicine.getExpiryDate())
                .description(medicine.getDescription())
                .build();
    }
}
