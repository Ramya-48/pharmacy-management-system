package com.pharmacy.service.impl;

import com.pharmacy.dto.DashboardResponse;
import com.pharmacy.repository.CategoryRepository;
import com.pharmacy.repository.MedicineRepository;
import com.pharmacy.repository.SupplierRepository;
import com.pharmacy.service.DashboardService;
import com.pharmacy.service.SaleService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;

@Service
@RequiredArgsConstructor
public class DashboardServiceImpl implements DashboardService {
    private final MedicineRepository medicineRepository;
    private final CategoryRepository categoryRepository;
    private final SupplierRepository supplierRepository;
    private final SaleService saleService;

    @Override
    public DashboardResponse summary() {
        return DashboardResponse.builder()
                .totalMedicines(medicineRepository.count())
                .totalCategories(categoryRepository.count())
                .totalSuppliers(supplierRepository.count())
                .todaySales(saleService.todayTotal())
                .monthlySales(saleService.monthlyTotal())
                .lowStockMedicines(medicineRepository.countByQuantityLessThan(10))
                .expiredMedicines(medicineRepository.countByExpiryDateBefore(LocalDate.now()))
                .build();
    }
}
