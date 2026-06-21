package com.pharmacy.service;

import com.pharmacy.dto.MedicineRequest;
import com.pharmacy.dto.MedicineResponse;

import java.util.List;

public interface MedicineService {
    MedicineResponse create(MedicineRequest request);
    List<MedicineResponse> findAll();
    MedicineResponse findById(Long id);
    MedicineResponse update(Long id, MedicineRequest request);
    void delete(Long id);
    List<MedicineResponse> search(String keyword);
    List<MedicineResponse> lowStock();
    List<MedicineResponse> expired();
}
