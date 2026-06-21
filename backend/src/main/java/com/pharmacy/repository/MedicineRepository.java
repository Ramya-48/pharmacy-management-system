package com.pharmacy.repository;

import com.pharmacy.entity.Medicine;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface MedicineRepository extends JpaRepository<Medicine, Long> {
    List<Medicine> findByMedicineNameContainingIgnoreCaseOrManufacturerContainingIgnoreCase(String name, String manufacturer);
    List<Medicine> findByQuantityLessThan(Integer quantity);
    List<Medicine> findByExpiryDateBefore(LocalDate date);
    long countByQuantityLessThan(Integer quantity);
    long countByExpiryDateBefore(LocalDate date);
}
