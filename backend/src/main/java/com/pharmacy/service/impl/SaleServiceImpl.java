package com.pharmacy.service.impl;

import com.pharmacy.dto.SaleResponse;
import com.pharmacy.entity.Sale;
import com.pharmacy.repository.SaleRepository;
import com.pharmacy.service.SaleService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class SaleServiceImpl implements SaleService {
    private final SaleRepository saleRepository;

    @Override
    public List<SaleResponse> findAll() {
        return saleRepository.findAll().stream().map(this::map).toList();
    }

    @Override
    public List<SaleResponse> today() {
        return saleRepository.findBySaleDateBetween(LocalDate.now().atStartOfDay(), LocalDate.now().atTime(LocalTime.MAX))
                .stream().map(this::map).toList();
    }

    @Override
    public List<SaleResponse> monthly() {
        LocalDate first = LocalDate.now().withDayOfMonth(1);
        return saleRepository.findBySaleDateBetween(first.atStartOfDay(), LocalDate.now().atTime(LocalTime.MAX))
                .stream().map(this::map).toList();
    }

    @Override
    public BigDecimal todayTotal() {
        return saleRepository.sumSalesBetween(LocalDate.now().atStartOfDay(), LocalDate.now().atTime(LocalTime.MAX));
    }

    @Override
    public BigDecimal monthlyTotal() {
        LocalDateTime start = LocalDate.now().withDayOfMonth(1).atStartOfDay();
        return saleRepository.sumSalesBetween(start, LocalDate.now().atTime(LocalTime.MAX));
    }

    private SaleResponse map(Sale sale) {
        return SaleResponse.builder()
                .id(sale.getId())
                .medicineId(sale.getMedicine().getId())
                .medicineName(sale.getMedicine().getMedicineName())
                .quantity(sale.getQuantity())
                .unitPrice(sale.getUnitPrice())
                .totalPrice(sale.getTotalPrice())
                .saleDate(sale.getSaleDate())
                .build();
    }
}
